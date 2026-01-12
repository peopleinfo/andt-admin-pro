## API Directory Overview

> The `api` directory stores all request interface files, organized by page. Each page maps to a directory. Directories can be nested, but each directory must include request interface files and type definition files.

Below is a typical directory structure for [`src/api/user`](https://github.com/condorheroblog/react-antd-admin/tree/main/src/api/user):

```zsh
├── api
│   └── user                  # User page, APIs organized by page
│       ├── index.ts          # Request interface file
│       └── types.ts          # Type definitions
```

If a page has subpages, continue nesting directories, for example: [`src/api/system`](https://github.com/condorheroblog/react-antd-admin/tree/main/src/api/system).

## File Notes

### Type Definition Files

Type names usually start with the page name and end with `Type`, for example:

```ts
export interface RoleItemType {
	id: number
	createTime: number
	updateTime: number
	name: string
	code: string
	status: 1 | 0
	remark: string
}
```

### Request Interface Files

A typical request interface file looks like this:

> Requests make full use of HTTP methods like `request.get` and `request.post`. Use the `ignoreLoading` parameter to skip the loading animation.

Notes:

1. For GET requests, put parameters in the `searchParams` object. For POST/PUT requests, put parameters in the `json` object.
2. Request paths must not start with `/`.

```ts
import type { RoleItemType } from "./types";
import { request } from "#src/utils/request";

export * from "./types";

/* Fetch role list */
export function fetchRoleList(data: any) {
	return request.get<ApiListResponse<RoleItemType>>("role-list", { searchParams: data, ignoreLoading: true }).json();
}

/* Create role */
export function fetchAddRoleItem(data: RoleItemType) {
	return request.post<ApiResponse<string>>("role-item", { json: data, ignoreLoading: true }).json();
}

/* Update role */
export function fetchUpdateRoleItem(data: RoleItemType) {
	return request.put<ApiResponse<string>>("role-item", { json: data, ignoreLoading: true }).json();
}

/* Delete role */
export function fetchDeleteRoleItem(id: number) {
	return request.delete<ApiResponse<string>>("role-item", { json: id, ignoreLoading: true }).json();
}
```

## `request.ts` Overview

`request.ts` is a request wrapper built on [`Ky`](https://github.com/sindresorhus/ky). See the implementation in [`src/utils/request`](https://github.com/condorheroblog/react-antd-admin/tree/main/src/utils/request).
