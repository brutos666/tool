package markdown

import (
	"bytes"
	"strings"

	"goTool/internal/api/domain"
)

func ConvertToMarkdown(space *domain.Space) (*bytes.Buffer, error) {
	var buffer bytes.Buffer
	if err := convertSpaceToSpec(&buffer, space); err != nil {
		return nil, err
	}
	return &buffer, nil
}

func convertSpaceToSpec(buffer *bytes.Buffer, space *domain.Space) error {
	title := strings.TrimSpace(space.GetTitle())
	content := strings.TrimSpace(space.GetText())
	// Affichage par défaut : permet une meilleure interprétation des titres et listes
	view := space.GetDisplay()
	children := space.GetChildrenSpaces().GetList()
	writeSection(buffer, title, content, 1)
	for _, child := range children {
		if err := convertSpace(buffer, child, 2, view); err != nil {
			return err
		}
	}
	return nil
}

func convertSpace(buffer *bytes.Buffer, space *domain.Space, level int, view string) error {
	// Si la visualisation par défaut est un checkList, les feuilles doivent être des puces
	// Si la visualisation par défaut est un example mapping, les examples/questions doivent être des puces
	children := space.GetChildrenSpaces().GetList()
	if len(children) == 0 && view == "Check" || view == "Example" && level == 3 {
		if err := convertSpaceToPuce(buffer, space, 0); err != nil {
			return err
		}
		return nil
	}

	display := space.GetDisplay()
	if display == "List" {
		if err := convertSpaceToList(buffer, space); err != nil {
			return err
		}
	} else {
		if err := convertSpaceToSection(buffer, space, level, view); err != nil {
			return err
		}
	}
	return nil
}

func convertSpaceToSection(buffer *bytes.Buffer, space *domain.Space, level int, view string) error {
	title := strings.TrimSpace(space.GetTitle())
	content := strings.TrimSpace(space.GetText())
	children := space.GetChildrenSpaces().GetList()
	writeSection(buffer, title, content, level)

	// Les enfants d'une section sont soit une section soit une liste de puces
	for _, child := range children {
		if err := convertSpace(buffer, child, level+1, view); err != nil {
			return err
		}
	}
	return nil
}

func convertSpaceToList(buffer *bytes.Buffer, space *domain.Space) error {
	title := strings.TrimSpace(space.GetTitle())
	content := strings.TrimSpace(space.GetText())
	children := space.GetChildrenSpaces().GetList()
	writeContent(buffer, title)
	writeContent(buffer, content)

	// Les enfants d'une liste sont des puces
	for _, child := range children {
		if err := convertSpaceToPuce(buffer, child, 0); err != nil {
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

func writeSection(buffer *bytes.Buffer, title, text string, level int) {
	if title != "" {
		writeTitle(buffer, title, level)
	}
	writeContent(buffer, text)
}

func writeTitle(buffer *bytes.Buffer, title string, level int) {
	_, _ = buffer.WriteString(strings.Repeat("#", level))
	_, _ = buffer.WriteString(" ")
	_, _ = buffer.WriteString(title)
	_, _ = buffer.WriteString("\n\n")
}

func writeContent(buffer *bytes.Buffer, content string) {
	if content != "" {
		_, _ = buffer.WriteString(content)
		_, _ = buffer.WriteString("\n\n")
	}
}

func writePuce(buffer *bytes.Buffer, title, content string, level int) {
	_, _ = buffer.WriteString(strings.Repeat("  ", level))
	_, _ = buffer.WriteString("- ")
	if content != "" {
		_, _ = buffer.WriteString(title + " : " + content)
	} else {
		_, _ = buffer.WriteString(title)
	}
	_, _ = buffer.WriteString("\n\n")
}
