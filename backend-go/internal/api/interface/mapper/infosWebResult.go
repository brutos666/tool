package mapper

import "goTool/internal/api/domain"

type InfosWebResult struct {
	Version string `json:"version"`
}

func ConvertInfosToWebResult(file *domain.Infos) *InfosWebResult {
	infosWebResult := new(InfosWebResult)
	infosWebResult.Version = file.GetVersion()
	return infosWebResult
}
