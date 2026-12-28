#!/usr/bin/env bash
# release.sh : usage  ./release.sh {start|publish|rollback} [version] [--dry-run]
set -euo pipefail

# ----- Configuration -----
DEV_BRANCH="main"            # branche de développement
RELEASE_PREFIX="release"     # branches release/x.y.z
PROD_BRANCH="production"
REMOTE="origin"
VERSION_FILE="VERSION"
CHANGELOG="CHANGELOG.md"
GO_DIR="backend-go"
GO_DESKTOP_DIR="backend-go/cmd/desktop"
JAVA_DIR="backend-tool"
ANGULAR_DIR="frontend-angular"
VANILLA_DIR="frontend-vanilla-tool"
DRY_RUN=0

# ----- Utilitaires -----
die()     { echo "❌ $*" >&2; exit 1; }
info()    { echo "▶ $*"; }
run()     { if (( DRY_RUN )); then echo "   [dry-run] $*"; else "$@"; fi; }
confirm() { read -rp "$1 [o/N] " r; [[ "$r" =~ ^[oOyY]$ ]] || die "Annulé."; }
last_tag(){ git describe --tags --abbrev=0 --match 'v*' 2>/dev/null || true; }
range()   { local t; t="$(last_tag)"; echo "${t:+$t..}HEAD"; }

bump() {  # bump <version> <major|minor|patch>
  local M m p; IFS=. read -r M m p <<< "$1"
  case "$2" in
    major) echo "$((M+1)).0.0" ;;
    minor) echo "$M.$((m+1)).0" ;;
    patch) echo "$M.$m.$((p+1))" ;;
  esac
}

suggest_kind() {  # déduit le type de bump depuis les commits conventionnels
  local log; log="$(git log --format='%s%n%b' "$(range)")"
  if grep -qE '^[a-z]+(\(.+\))?!:|BREAKING CHANGE' <<< "$log"; then echo major
  elif grep -qE '^feat(\(.+\))?:' <<< "$log"; then echo minor
  else echo patch; fi
}

ask_version() {
  local cur kind sugg new
  cur="$(cat "$VERSION_FILE" 2>/dev/null || echo 0.0.0)"
  kind="$(suggest_kind)"
  sugg="$(bump "$cur" "$kind")"
  read -rp "Version actuelle: $cur | suggérée ($kind): $sugg | nouvelle [$sugg]: " new
  echo "${new:-$sugg}"
}

run_tests() {
  info "Tests"
  (cd "$GO_DIR" && go test ./... && go tool gotest ./...)
  (cd "$JAVA_DIR" && mvn -q test)
  (cd "$ANGULAR_DIR" && npm ci && npx ng test --watch=false)
  (npm ci && npm test)
}

set_version() {
  info "Version $1"
  if (( DRY_RUN )); then echo "   [dry-run] écriture $VERSION_FILE=$1"; else echo "$1" > "$VERSION_FILE"; fi
  (cd "$ANGULAR_DIR" && run npm version "$1" --no-git-tag-version --allow-same-version)
  (cd "$VANILLA_DIR" && run npm version "$1" --no-git-tag-version --allow-same-version)
  (cd "$JAVA_DIR" && run mvn -q versions:set -DnewVersion="$1" -DgenerateBackupPoms=false)
  (cd "$GO_DESKTOP_DIR" && run sed -i.bak -E 's/^(  version:).*/\1 "'"$1"'" # The application version/' build/config.yml \
   && run sed -i.bak -E 's/^(version:).*/version: "'"$1"'"/' build/linux/nfpm/nfpm.yaml \
   && run rm -f build/config.yml.bak build/linux/nfpm/nfpm.yaml.bak)

  local j="$GO_DESKTOP_DIR/build/windows/info.json"
  if (( DRY_RUN )); then
    echo "   [dry-run] $j : ProductVersion=$1, file_version=$1.0"
  else
    jq --arg v "$1" --arg f "$1.0" \
      '.fixed.file_version = $f | .info["0409"].ProductVersion = $v' \
      "$j" > "$j.tmp" && mv "$j.tmp" "$j"
  fi
}

release_notes() {  # génère la section changelog depuis les commits
  echo "## v$1 — $(date +%F)"
  echo
  local pair type title lines
  for pair in feat:Fonctionnalités fix:Corrections perf:Performances \
              refactor:Refactorisation docs:Documentation chore:Maintenance; do
    type="${pair%%:*}"; title="${pair#*:}"
    lines="$(git log --no-merges --format='- %s' "$(range)" | grep -E "^- $type(\(.+\))?!?:" || true)"
    if [[ -n "$lines" ]]; then printf '### %s\n%s\n\n' "$title" "$lines"; fi
  done
}

write_changelog() {
  local notes; notes="$(release_notes "$1")"
  if (( DRY_RUN )); then echo "   [dry-run] changelog:"; sed 's/^/     /' <<< "$notes"; return; fi
  { printf '%s\n\n' "$notes"; cat "$CHANGELOG" 2>/dev/null || true; } > "$CHANGELOG.tmp"
  mv "$CHANGELOG.tmp" "$CHANGELOG"
}

# ----- Étapes -----
cmd_start() {
  local new="${1:-}" rel
  [[ "$(git branch --show-current)" == "$DEV_BRANCH" ]] || die "Place-toi sur '$DEV_BRANCH'."
  [[ -z "$(git status --porcelain)" ]] || die "Arbre git non propre."
  git fetch -q "$REMOTE"
  [[ "$(git rev-parse HEAD)" == "$(git rev-parse "$REMOTE/$DEV_BRANCH")" ]] || die "$DEV_BRANCH n'est pas à jour avec $REMOTE."

  [[ -n "$new" ]] || new="$(ask_version)"
  rel="$RELEASE_PREFIX/$new"
  git rev-parse -q --verify "refs/tags/v$new" >/dev/null && die "Le tag v$new existe déjà."
  git show-ref -q --verify "refs/heads/$rel" && die "La branche $rel existe déjà."

  run_tests                                  # tests avant toute modification
  git checkout -b "$rel"
  set_version "$new"
  write_changelog "$new"
  run git add -A
  run git commit -m "chore(release): v$new"
  confirm "Pousser $rel sur $REMOTE ?"
  run git push -u "$REMOTE" "$rel"
  info "Branche $rel prête. Vérifie-la, puis lance : ./release.sh publish $new"
}

cmd_publish() {
  local new="${1:-}" rel
  [[ -n "$new" ]] || die "Usage : publish <version>"
  rel="$RELEASE_PREFIX/$new"
  [[ -z "$(git status --porcelain)" ]] || die "Arbre git non propre."
  git fetch -q "$REMOTE"
  git show-ref -q --verify "refs/remotes/$REMOTE/$rel" || die "$rel introuvable sur $REMOTE."

  git checkout -q "$rel"
  
  confirm "Merger $rel dans $PROD_BRANCH et publier v$new ?"

  if git show-ref -q --verify "refs/remotes/$REMOTE/$PROD_BRANCH"; then
    git checkout -q -B "$PROD_BRANCH" "$REMOTE/$PROD_BRANCH"
  else
    git checkout -q -b "$PROD_BRANCH" "$DEV_BRANCH"   # première mise en prod
  fi

  run git merge --no-ff -m "chore(release): v$new" "$rel"
  run git tag -a "v$new" -m "Version $new"
  run gh auth login

  confirm "Es-tu authentifié ?"

  cmd_publish_next "$new"
}

cmd_publish_next() {
  local new="$1" rel
  
  [[ -n "$new" ]] || die "Usage : publish_next <version>"
  rel="$RELEASE_PREFIX/$new"

  notes="$(awk 'NR==1{next} /^## v/{exit} {print}' CHANGELOG.md)"
  
  run git push "$REMOTE" "$PROD_BRANCH" "v$new"
  run gh release create "v$new" --title "v$new" --notes "$notes"

  # retour dans la branche de dev
  git checkout -q "$DEV_BRANCH"
  run git merge --no-ff -m "chore: retour de release v$new dans $DEV_BRANCH" "$rel"
  run git push "$REMOTE" "$DEV_BRANCH"
  run git pull
  info "v$new publiée."

  # Suppression branche release
  run git push "$REMOTE" --delete "$rel"
  run git branch -D "$rel"
}

cmd_rollback() {
  local new="${1:-}" m
  [[ -n "$new" ]] || die "Usage : rollback <version>"
  confirm "Annuler la release v$new (tag, release GitHub, revert sur $PROD_BRANCH) ?"
  run git push "$REMOTE" ":refs/tags/v$new" || true
  run git tag -d "v$new" || true
  run gh release delete "v$new" --yes || true
  git fetch -q "$REMOTE"
  git checkout -q -B "$PROD_BRANCH" "$REMOTE/$PROD_BRANCH"
  m="$(git log --merges --format=%H --grep="^chore(release): v$new$" -n1)"
  [[ -n "$m" ]] || die "Merge de v$new introuvable sur $PROD_BRANCH."
  run git revert -m 1 --no-edit "$m"
  run git push "$REMOTE" "$PROD_BRANCH"
  git checkout -q "$DEV_BRANCH"
  info "Release v$new annulée. Le retour dans $DEV_BRANCH n'est pas annulé, à traiter à la main si besoin."
}

# ----- Dispatch -----
ARGS=()
for a in "$@"; do
  if [[ "$a" == "--dry-run" ]]; then DRY_RUN=1; else ARGS+=("$a"); fi
done
set -- "${ARGS[@]+"${ARGS[@]}"}"

case "${1:-}" in
  start)    cmd_start    "${2:-}" ;;
  publish)  cmd_publish  "${2:-}" ;;
  publish_next)  cmd_publish_next  "${2:-}" ;;
  rollback) cmd_rollback "${2:-}" ;;
  *) echo "Usage : $0 {start|publish|rollback} [version] [--dry-run]"; exit 1 ;;
esac