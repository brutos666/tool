package repository

import (
	"bufio"
	"bytes"
	"context"
	"encoding/csv"
	"errors"
	"io"
	"strconv"
	"strings"
	"treeConverter"

	"goTool/internal/api/domain"
	"goTool/internal/api/domain/domainMessage"
	"goTool/internal/api/infrastructure/markdown"
)

const CSV_SEPARATOR = ';'

type spaceFRepository struct{}

func SpaceFile() domain.SpaceFileRepository {
	return &spaceFRepository{}
}

func (repo *spaceFRepository) Load(ctx context.Context, sourceFile domain.FileReader) ([]*domain.Space, error) {
	if strings.HasSuffix(sourceFile.FileName(), ".md") {
		return markdown.Parse(sourceFile)
	}
	flatItems, err := convertCsvToFlatItems(sourceFile)
	if err != nil {
		return nil, err
	}
	spaces := treeConverter.ConvertFlatToTree[FlatItem, *domain.Space](domain.ROOT_ID, flatItems)
	return spaces, nil
}

func (repo *spaceFRepository) ConvertToMarkdown(ctx context.Context, nodeSpace domain.NodeSpace) (*bytes.Buffer, error) {
	return markdown.ConvertToMarkdown(nodeSpace.GetSpace())
}

func (repo *spaceFRepository) Write(ctx context.Context, nodeSpace domain.NodeSpace) (*bytes.Buffer, error) {
	var buf bytes.Buffer
	// BOM UTF-8 : Excel reconnaît ainsi l'encodage (accents)
	_, err := buf.Write([]byte{0xEF, 0xBB, 0xBF})
	if err != nil {
		return nil, err
	}

	csvWriter := csv.NewWriter(&buf)
	csvWriter.Comma = CSV_SEPARATOR

	// Entête de colonnes
	err = csvWriter.Write([]string{"ID", "NEXTID", "PARENTID", "STATE", "DISPLAY", "TEXT", "TITLE"})
	if err != nil {
		return nil, err
	}
	parentPath := []string{"-1"}
	err = writeSpace(csvWriter, *nodeSpace.GetSpace(), parentPath, 0, true)
	if err != nil {
		return nil, err
	}
	csvWriter.Flush() // vide le tampon vers le client
	err = csvWriter.Error()
	if err != nil {
		return nil, err
	}
	return &buf, nil
}

func convertCsvToFlatItems(sourceFile domain.FileReader) ([]FlatItem, error) {
	// Lit les 3 premiers octets et ne les consomme que si ce sont ceux du BOM
	reader := bufio.NewReader(sourceFile)
	bom, err := reader.Peek(3)
	if err == nil && bytes.Equal(bom, []byte("\xEF\xBB\xBF")) {
		_, err = reader.Discard(3)
		if err != nil {
			return nil, err
		}
	}

	csvReader := csv.NewReader(reader)
	csvReader.Comma = CSV_SEPARATOR
	csvReader.ReuseRecord = true

	// Lecture de la 1ere ligne qui définit les noms des colonnes
	firstLine, err := csvReader.Read()

	if errors.Is(err, io.EOF) {
		return nil, domainMessage.Errorf("Le fichier est vide")
	}
	positionByName := convertToPosition(firstLine)
	flatItems := make([]FlatItem, 0)
	n := 0
	for {
		rec, err := csvReader.Read()
		if errors.Is(err, io.EOF) {
			break
		}
		if err != nil {
			return nil, err
		}
		n++
		flatItems = append(flatItems, convertLineToSpaceModel(positionByName, rec, n))
	}
	return flatItems, nil
}

func convertLineToSpaceModel(positionByName map[string]int, line []string, lineNumber int) FlatItem {
	flatItem := new(FlatItem)
	flatItem.SetId(getLineValue(line, positionByName, "ID"))
	flatItem.SetTitle(getLineValue(line, positionByName, "TITLE"))
	flatItem.SetText(getLineValue(line, positionByName, "TEXT"))
	flatItem.SetState(getLineValue(line, positionByName, "STATE"))
	flatItem.SetDisplay(getLineValue(line, positionByName, "DISPLAY"))
	flatItem.SetParentId(getLineValue(line, positionByName, "PARENTID"))
	flatItem.SetNextId(getLineValue(line, positionByName, "NEXTID"))
	return *flatItem
}

func getLineValue(line []string, positionByName map[string]int, field string) string {
	value, ok := positionByName[field]
	if ok {
		return line[value]
	}
	return ""
}

func convertToPosition(firstLine []string) map[string]int {
	positionByName := make(map[string]int, len(firstLine))
	for index, value := range firstLine {
		positionByName[strings.ToUpper(value)] = index
	}
	return positionByName
}

func writeSpace(csvWriter *csv.Writer, space domain.Space, parentPath []string, index int, noNext bool) error {
	var path []string
	// Ne pas exporter le noeud racine
	if space.GetId() == domain.ROOT_ID {
		path = parentPath
	} else {
		path = append(parentPath, strconv.Itoa(index))
		err := csvWriter.Write(getCsvLine(space, parentPath, index, noNext))
		if err != nil {
			return err
		}
	}
	spaces := space.GetChildrenSpaces().GetList()
	lastIndex := len(spaces) - 1
	for childIndex, childSpace := range spaces {
		err := writeSpace(csvWriter, *childSpace, path, childIndex, lastIndex == childIndex)
		if err != nil {
			return err
		}
	}
	return nil
}

func getCsvLine(space domain.Space, parentPath []string, index int, noNext bool) []string {
	// NOTE : Choix différent du Java. Ici l'identifiant représente le chemin
	idPath := append(parentPath, strconv.Itoa(index))
	nextIdPath := []string{}
	if !noNext {
		nextIdPath = append(parentPath, strconv.Itoa(index+1))
	}
	// "ID";"NEXTID";"PARENTID";"STATE";"DISPLAY";"TEXT";"TITLE"
	return []string{pipeJoin(idPath), pipeJoin(nextIdPath), pipeJoin(parentPath), space.GetState(), space.GetDisplay(), space.GetText(), space.GetTitle()}
}

func pipeJoin(path []string) string {
	return strings.Join(path, "|")
}
