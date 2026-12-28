package markdown

import (
	"bytes"
	"strings"

	"goTool/internal/api/domain"
)

func ConvertToMarkdown(space *domain.Space) (*bytes.Buffer, error) {
	var buffer bytes.Buffer
	if err := convertSpaceToSection(&buffer, space, 1, space.GetDisplay()); err != nil {
		return nil, err
	}
	return &buffer, nil
}

func convertSpaceToSection(buffer *bytes.Buffer, space *domain.Space, level int, view string) (err error) {
	title := strings.TrimSpace(space.GetTitle())
	content := strings.TrimSpace(space.GetText())
	children := space.GetChildrenSpaces().GetList()
	writeSection(buffer, title, content, level)
	// Les enfants d'une section sont soit une section soit une liste de puces
	for index, child := range children {
		section := isSection(child, level+1, view)
		if section || index == 0 {
			writeEmptyLine(buffer)
		}
		if section {
			err = convertSpaceToSection(buffer, child, level+1, view)
		} else {
			err = convertSpaceToPuce(buffer, child, 0)
		}
		if err != nil {
			return err
		}
	}
	return nil
}

func convertSpaceToPuce(buffer *bytes.Buffer, space *domain.Space, level int) error {
	title := strings.TrimSpace(space.GetTitle())
	content := strings.TrimSpace(space.GetText())
	children := space.GetChildrenSpaces().GetList()
	writePuce(buffer, title, content, level)
	// Les enfants d'une puce sont des sous-puces.
	for _, child := range children {
		if err := convertSpaceToPuce(buffer, child, level+1); err != nil {
			return err
		}
	}
	return nil
}

func isSection(space *domain.Space, level int, view string) bool {
	// Si la visualisation par défaut est une checkList, les feuilles doivent être des puces
	// Si la visualisation par défaut est un example mapping, les examples/questions doivent être des puces
	display := space.GetDisplay()
	if display == "Section" || view == "Example" && level < 3 {
		return true
	}
	children := space.GetChildrenSpaces().GetList()
	return view == "Check" && len(children) > 0
}

func writeSection(buffer *bytes.Buffer, title, text string, level int) {
	writeTitle(buffer, title, level)
	if text != "" {
		writeEmptyLine(buffer)
		writeContent(buffer, text)
	}
}

func writeTitle(buffer *bytes.Buffer, title string, level int) {
	_, _ = buffer.WriteString(strings.Repeat("#", level))
	_, _ = buffer.WriteString(" ")
	_, _ = buffer.WriteString(title)
	_, _ = buffer.WriteString("\n")
}

func writeContent(buffer *bytes.Buffer, content string) {
	if content != "" {
		_, _ = buffer.WriteString(content)
		_, _ = buffer.WriteString("\n")
	}
}

func writePuce(buffer *bytes.Buffer, title, content string, level int) {
	_, _ = buffer.WriteString(strings.Repeat("  ", level))
	_, _ = buffer.WriteString("- ")
	if title != "" && content != "" {
		_, _ = buffer.WriteString(title + " : " + content)
	} else {
		_, _ = buffer.WriteString(title)
		_, _ = buffer.WriteString(content)
	}
	_, _ = buffer.WriteString("\n")
}

func writeEmptyLine(buffer *bytes.Buffer) {
	_, _ = buffer.WriteString("\n")
}
