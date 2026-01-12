import type { AppRouteRecordRaw } from "#src/router/types";

/**
 * @description Adds a unique ID to route objects, replacing the automatically generated ID.
 * The ID defaults to the route path.
 *
 * @example
 * { path: '/dashboard' } -> { path: '/dashboard', id: '/dashboard' }
 */
export function addRouteIdByPath(routes: AppRouteRecordRaw[], parentId = "") {
	return routes.map((route) => {
		/**
		 * @description If it is an index route, the ID is the parent path followed by "/".
		 */
		const newRoute = { ...route, id: route.index ? `${parentId}/` : route.path };

		if (newRoute.children && newRoute.children.length > 0) {
			newRoute.children = addRouteIdByPath(newRoute.children, route.path);
		}

		return newRoute;
	});
}
