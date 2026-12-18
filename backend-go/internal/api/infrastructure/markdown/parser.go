package markdown

import (
	"bytes"
	"fmt"
	"io"
	"strings"
	"treeConverter"

	"goTool/internal/api/domain"
	"goTool/internal/api/utilities"

	"github.com/yuin/goldmark/v2/ast"
	"github.com/yuin/goldmark/v2/parser"
	"github.com/yuin/goldmark/v2/text"
)

func Parse(reader domain.FileReader) ([]*domain.Space, error) {
	data, err := io.ReadAll(reader)
	if err != nil {
		return nil, fmt.Errorf(
			"lecture du fichier %q : %w",
			reader.FileName(),
			err,
		)
	}
	metadata, body := extractMetadata(data)
	doc := parser.New().Parse(body)
	return parseChildren(reader.FileName(), metadata, doc, body)
}

func parseChildren(fileName, metadata string, parent ast.Node, data []byte) ([]*domain.Space, error) {
	stack := utilities.Stack[*domain.Space]{}

	rootSpace := newRoot(fileName, metadata)

	stack.Push(rootSpace)
	currentLevel := 0
	rulesTitle := ""

	for child := parent.FirstChild(); child != nil; child = child.NextSibling() {
		switch node := child.(type) {

		case *ast.Heading:
			title, err := convertSegmentsToString(node.Source(), data)
			if err != nil {
				return nil, err
			}
			space := newSection(title)
			level := node.Level
			levelSpace := searchLevelSpace(level, currentLevel, &stack)
			levelSpace.GetChildrenSpaces().AddSpace(space)

			stack.Push(space)
			currentLevel = level

		case *ast.List:
			// Un texte qui termine par ":" et qui est suivi d'une liste est le titre de la liste
			rulesSpace, err := parseList(rulesTitle, node, data)
			if err != nil {
				return nil, err
			}
			rulesTitle = ""
			stack.Last().GetChildrenSpaces().AddSpace(rulesSpace)

		case *ast.CodeBlock:
			text, err := convertSegmentsToString(node.Value.Segments(), data)
			if err != nil {
				return nil, err
			}
			text, err = surroundCodeBlock(text, node, data)
			if err != nil {
				return nil, err
			}
			addSection(text, &stack)
		case *ast.HTMLBlock:
			text, err := convertSegmentsToString(node.Value.Segments(), data)
			if err != nil {
				return nil, err
			}
			addSection(text, &stack)
		case *ast.Blockquote:
			text, err := convertSegmentsToString(node.Source(), data)
			if err != nil {
				return nil, err
			}
			addSection(text, &stack)

		case *ast.Paragraph:
			var segments []text.Segment
			// Si le dernier caractère est ":", on conserve le dernier segment pour le mettre en tant que titre de la liste
			segments, rulesTitle = extractRules(node.Source(), data, child.NextSibling())
			text, err := convertSegmentsToString(segments, data)
			if err != nil {
				return nil, err
			}
			addSection(text, &stack)
		}
	}

	return []*domain.Space{rootSpace}, nil
}

func extractRules(segments []text.Segment, data []byte, nextNode ast.Node) ([]text.Segment, string) {
	lastSegment := segments[len(segments)-1].Str(data)
	if strings.HasSuffix(lastSegment, ":") {
		_, ok := nextNode.(*ast.List)
		if ok {
			return segments[:len(segments)-1], lastSegment
		}
	}
	return segments, ""
}

func parseList(rulesTitle string, list *ast.List, data []byte) (*domain.Space, error) {
	var spaces []*domain.Space

	rulesSpace := newList(rulesTitle)

	for item := list.FirstChild(); item != nil; item = item.NextSibling() {
		if item.Kind() != ast.KindListItem {
			continue
		}

		var title string
		var content strings.Builder
		var children domain.Spaces

		for child := item.FirstChild(); child != nil; child = child.NextSibling() {
			switch node := child.(type) {

			case *ast.Paragraph:
				text, err := convertSegmentsToString(node.Source(), data)
				if err != nil {
					return nil, err
				}
				if title == "" {
					title, text = splitTitle(text)
				} else {
					text = strings.TrimSpace(text)
				}
				if text != "" {
					_, err := content.WriteString(text)
					if err != nil {
						return nil, err
					}
				}
			case *ast.CodeBlock:
				text, err := convertSegmentsToString(node.Source(), data)
				if err != nil {
					return nil, err
				}
				_, err = content.WriteString(text)
				if err != nil {
					return nil, err
				}

			case *ast.List:
				space, err := parseList("", node, data)
				if err != nil {
					return nil, err
				}
				children.AddSpace(space)
			}
		}

		space := newPuce(title, content.String())
		space.SetChildrenSpaces(&children)

		spaces = append(spaces, space)
	}
	rulesSpace.GetChildrenSpaces().AddSpaces(spaces)
	return rulesSpace, nil
}

func splitTitle(value string) (string, string) {
	title, content, found := strings.Cut(value, ":")
	if !found {
		return strings.TrimSpace(value), ""
	}
	return strings.TrimSpace(title), strings.TrimSpace(content)
}

func extractMetadata(src []byte) (metadata string, body []byte) {
	const delim = "---\n"
	if !bytes.HasPrefix(src, []byte(delim)) {
		return "", src
	}
	end := bytes.Index(src[len(delim):], []byte("\n"+delim))
	if end == -1 {
		return "", src
	}
	cut := len(delim) + end + 1 + len(delim) // fin du second "---\n"
	return string(src[:cut]), src[cut:]
}

func convertSegmentsToString(segments []text.Segment, data []byte) (string, error) {
	var strSegments strings.Builder
	for _, segment := range segments {
		_, err := strSegments.WriteString(segment.Str(data))
		if err != nil {
			return "", err
		}
	}
	return strings.TrimSpace(strSegments.String()), nil
}

func searchLevelSpace(level int, currentLevel int, stack *utilities.Stack[*domain.Space]) *domain.Space {
	if level == currentLevel {
		// Frere de l'espace courant
		stack.Pop()
	} else if level < currentLevel {
		// Parent
		stack.Pop()
		for range currentLevel - level {
			stack.Pop()
		}
	}
	return stack.Last()
}

/** Écrit dans la section courante ou ajoute une nouvelle section si besoin */
func addSection(text string, stack *utilities.Stack[*domain.Space]) {
	currentSpace := stack.Last()
	// Si l'espace courant a des enfants, on créé une nouvelle section sans titre
	if len(currentSpace.GetChildrenSpaces().GetList()) > 0 {
		stack.Pop()
		currentSpace = stack.Push(newSection(""))
	}
	currentSpace.SetText(currentSpace.GetText() + text)
}

func surroundCodeBlock(text string, node *ast.CodeBlock, data []byte) (string, error) {
	var section strings.Builder
	_, err := section.WriteString("```")
	if err != nil {
		return "", err
	}
	langage, ok := node.Language(data)
	if ok {
		_, err = section.WriteString(langage)
		if err != nil {
			return "", err
		}
	}
	_, err = section.WriteString("\n")
	if err != nil {
		return "", err
	}
	_, err = section.WriteString(text)
	if err != nil {
		return "", err
	}
	_, err = section.WriteString("\n```")
	if err != nil {
		return "", err
	}
	return section.String(), nil
}

func newRoot(fileName string, metadata string) *domain.Space {
	return newSpace(fileName, metadata, "Spec")
}

func newSection(title string) *domain.Space {
	return newSpace(title, "", "")
}

func newList(title string) *domain.Space {
	return newSpace(title, "", "List")
}

func newPuce(title, content string) *domain.Space {
	if len(title) == 0 {
		return newSpace(content, "", "")
	}
	return newSpace(title, content, "")
}

func newSpace(title, text, display string) *domain.Space {
	space := new(domain.Space)
	space.SetId("")
	space.SetChildrenSpaces(new(domain.Spaces))
	space.SetStatus(treeConverter.OK)
	space.SetTitle(strings.TrimSpace(title))
	space.SetText(text)
	space.SetState("TODO")
	space.SetDisplay(display)
	return space
}
