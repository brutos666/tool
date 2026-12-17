package domain

import (
	"bytes"
	"context"
)

type DataInitRepository interface {
	Init(ctx context.Context) error
}

type SpaceCommandRepository interface {
	SaveCurrentSpace(ctx context.Context, dataAccessId int, nodeSpace *NodeSpace) error
	SaveSpaces(ctx context.Context, dataAccessId int, spaces *Spaces) error
	ReplaceSpaces(ctx context.Context, dataAccessId int, spaces *Spaces) error
}
type SpaceQueryRepository interface {
	FindAll(ctx context.Context, dataAccessId int) ([]*Space, error)
	Load(ctx context.Context, dataAccessId int, item ItemInfos) (*Space, error)
}

type SpaceFileRepository interface {
	Write(ctx context.Context, nodeSpace NodeSpace) (*bytes.Buffer, error)
	ConvertToMarkdown(ctx context.Context, nodeSpace NodeSpace) (*bytes.Buffer, error)
	Load(ctx context.Context, sourceFile FileReader) ([]*Space, error)
}

type UserCommandRepository interface {
	CreateUserIfNotExists(ctx context.Context, dataAccessId int, user *User, hashPassword string) (alreadyExists bool, err error)
	GetUsersWithEmail(ctx context.Context, dataAccessId int, email string) ([]User, error)
	UpdateToken(ctx context.Context, dataAccessId int, userId string, tokenGenerator TokensProduct) error
}
type UserQueryRepository interface {
	FindAll(ctx context.Context, dataAccessId int) ([]*User, error)
}

type FileCommandRepository interface {
	AddFile(ctx context.Context, dataAccessId int, name string) (*File, error)
	UpdateSaved(ctx context.Context, dataAccessId int) (*File, error)
	DeleteOldFiles(ctx context.Context, dataAccessId int) error
}

type FileQueryRepository interface {
	GiveLastOpened(ctx context.Context, dataAccessId int) ([]*File, error)
}
