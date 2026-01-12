import type { AppRouteRecordRaw } from "#src/router/types";

/**
 * @description Sort routes in ascending order based on the 'order' property in the route handle.
 */
export function ascending(arr: AppRouteRecordRaw[]) {
	return arr.map((routeItem, routeIndex) => ({
		...routeItem,
		handle: {
			...routeItem.handle,
			/**
			 * @description Automatically create 'order' based on the index if it doesn't exist.
			 */
			order: routeItem?.handle?.order || routeIndex + 2,
		},
	})).sort(
		(a, b) => {
			return a?.handle?.order - b?.handle?.order;
		},
	);
}
