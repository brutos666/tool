package markdown

import (
	"bytes"
	"strings"

	"goTool/internal/api/domain"
)

func ConvertToMarkdown(space *domain.Space) (*bytes.Buffer, error) {
	var buffer bytes.Buffer
	if err := convertSpaceToMarkdown(&buffer, space, 1); err != nil {
		return nil, err
	}
	return &buffer, nil
}

func convertSpaceToMarkdown(buffer *bytes.Buffer, space *domain.Space, level int) error {
	title := strings.TrimSpace(space.GetTitle())
	content := strings.TrimSpace(space.GetText())
	children := space.GetChildrenSpaces().GetList()

	if title != "" {
		if level > 6 {
			level = 6
		}
		writeTitle(buffer, title, level)
		if content != "" {
			_, _ = buffer.WriteString("\n")
			writeContent(buffer, content)
		}
		if len(children) == 0 {
			return nil
		}
		_, _ = buffer.WriteString("\n")
		// Les enfants sont placés un niveau en dessous.
		for _, child := range children {
			if err := convertSpaceToMarkdown(buffer, child, level+1); err != nil {
				return err
			}
		}
		_, _ = buffer.WriteString("\n")
		return nil
	}

	// Un espace sans titre devient une puce.
	if content != "" {
		writePuce(buffer, content)
	}
	// Les enfants d'une puce sont des sous-puces.
	for _, child := range children {
		if err := convertSpaceToMarkdown(buffer, child, level+1); err != nil {
			return err
		}
	}

	return nil
}

func writeTitle(buffer *bytes.Buffer, title string, level int) {
	_, _ = buffer.WriteString(strings.Repeat("#", level))
	_, _ = buffer.WriteString(" ")
	_, _ = buffer.WriteString(title)
	_, _ = buffer.WriteString("\n")
}

func writeContent(buffer *bytes.Buffer, content string) {
	_, _ = buffer.WriteString(content)
	_, _ = buffer.WriteString("\n")
}

func writePuce(buffer *bytes.Buffer, content string) {
	_, _ = buffer.WriteString("- ")
	_, _ = buffer.WriteString(content)
	_, _ = buffer.WriteString("\n")
}
