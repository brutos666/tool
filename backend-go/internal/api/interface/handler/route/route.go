package route

const (
	REFRESH             string = "/api/authenticate/refresh"
	LOGIN               string = "/api/authenticate/login"
	SIGNUP              string = "/api/authenticate/signup"
	USER_FIND_ALL       string = "/api/user/findAllUsers"
	ITEM_FIND_ALL       string = "/api/item/findAllItems"
	ITEM_LOAD           string = "/api/item/load"
	ITEM_SAVE           string = "/api/item/save"
	ITEM_OPEN           string = "/api/item/open"
	ITEM_IMPORT         string = "/api/import/items"
	ITEM_EXPORT         string = "/api/export/items"
	ITEM_CONVERT_MD     string = "/api/convertMarkdown/items"
	FILE_INFOS          string = "/api/file/infos"
	FILE_REGISTER       string = "/api/file/register"
	FILE_REGISTER_SAVED string = "/api/file/registerLastSaved"
	STOP                string = "/stop"
	START               string = "/start"
	VERSION             string = "/api/version"
)
