package domain

type Infos struct {
	version string
}

func (file Infos) GetVersion() string         { return file.version }
func (file *Infos) SetVersion(version string) { file.version = version }
