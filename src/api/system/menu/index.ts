import type { MenuItemType } from "./types";
import { request } from "#src/utils/request";

export * from "./types";

/**
 * @description Fetch menu list.
 */
export function fetchMenuList(data: any) {
	return request.get<ApiListResponse<MenuItemType>>("menu-list", { searchParams: data, ignoreLoading: true }).json();
}

/**
 * @description Create menu.
 */
export function fetchAddMenuItem(data: MenuItemType) {
	return request.post<ApiResponse<string>>("menu-item", { json: data, ignoreLoading: true }).json();
}

/**
 * @description Update menu.
 */
export function fetchUpdateMenuItem(data: MenuItemType) {
	return request.put<ApiResponse<string>>("menu-item", { json: data, ignoreLoading: true }).json();
}

/**
 * @description Delete menu.
 */
export function fetchDeleteMenuItem(id: number) {
	return request.delete<ApiResponse<string>>("menu-item", { json: id, ignoreLoading: true }).json();
}
