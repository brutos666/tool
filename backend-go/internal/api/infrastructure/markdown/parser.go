package markdown

import (
	"fmt"
	"io"
	"strings"
	"treeConverter"

	"goTool/internal/api/domain"
	"goTool/internal/api/utilities"

	"github.com/yuin/goldmark/v2/ast"
	"github.com/yuin/goldmark/v2/parser"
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

	p := parser.New()
	doc := p.Parse(data)
	return parseChildren(doc, data, 0)
}

func newSpace(title, content string) *domain.Space {
	space := new(domain.Space)
	space.SetId("")
	space.SetChildrenSpaces(new(domain.Spaces))
	space.SetStatus(treeConverter.OK)
	space.SetTitle(strings.TrimSpace(title))
	space.SetText(strings.TrimSpace(content))
	space.SetState("TODO")
	space.SetDisplay("")
	return space
}

func parseChildren(parent ast.Node, data []byte, level int) ([]*domain.Space, error) {
	rootSpace := newSpace("Root", "")
	stack := utilities.Stack[*domain.Space]{}
	stack.Push(rootSpace)

	currentSpace := rootSpace
	currentLevel := 0

	for child := parent.FirstChild(); child != nil; child = child.NextSibling() {
		switch node := child.(type) {

		case *ast.Heading:
			text := ""
			for _, segment := range node.Source() {
				text = text + segment.Str(data)
			}
			title := strings.TrimSpace(text)
			space := newSpace(title, "")
			level := node.Level
			if level == currentLevel {
				// Frere de l'espace courant
				stack.Pop()
				currentSpace = stack.Last()
			} else if level < currentLevel {
				// Parent
				currentSpace = stack.Pop()
				for range currentLevel - level {
					currentSpace = stack.Pop()
				}
			}
			currentSpace.GetChildrenSpaces().AddSpace(space)
			currentSpace = space
			stack.Push(space)
			currentLevel = level

		case *ast.List:
			list, err := parseList(node, data)
			if err != nil {
				return nil, err
			}
			currentSpace.GetChildrenSpaces().AddSpaces(list)

		case *ast.Paragraph:
			// Le texte des paragraphes est conservé.
			// Son rattachement au Space courant sera traité
			// dans la version complète du parseur.
			text := ""
			for _, segment := range node.Source() {
				text = text + segment.Str(data)
			}
			currentSpace.SetText(strings.TrimSpace(text))
		}
	}

	return rootSpace.GetChildrenSpaces().GetList(), nil
}

func parseList(list *ast.List, data []byte) ([]*domain.Space, error) {
	var spaces []*domain.Space

	for item := list.FirstChild(); item != nil; item = item.NextSibling() {
		if item.Kind() != ast.KindListItem {
			continue
		}

		var content strings.Builder
		var children domain.Spaces

		for child := item.FirstChild(); child != nil; child = child.NextSibling() {
			switch node := child.(type) {

			case *ast.Paragraph:
				text := ""
				for _, segment := range node.Source() {
					text = text + segment.Str(data)
				}
				value := strings.TrimSpace(text)
				if value != "" {
					_, err := content.WriteString(value)
					if err != nil {
						return nil, err
					}
				}

			case *ast.List:
				spaces, err := parseList(node, data)
				if err != nil {
					return nil, err
				}
				children.SetList(append(children.GetList(), spaces...))
			}
		}

		space := newSpace("", content.String())
		space.SetChildrenSpaces(&children)

		spaces = append(spaces, space)
	}

	return spaces, nil
}

func splitTitle(value string) (string, string) {
	title, content, found := strings.Cut(value, ":")
	if !found {
		return strings.TrimSpace(value), ""
	}

	return strings.TrimSpace(title), strings.TrimSpace(content)
}
