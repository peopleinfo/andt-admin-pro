import type { AppRouteRecordRaw } from "#src/router/types";

import { filterTree } from "#src/utils/tree";

/**
 * @description Dynamically generate routes - Frontend approach.
 */
export function generateRoutesByFrontend(
	routes: AppRouteRecordRaw[],
	roles: string[],
) {
	/**
	 * @description Filter the route table based on role identifiers to determine if the current user has the specified permissions.
	 */
	const finalRoutes = filterTree(routes, (route) => {
		return hasAuthority(route, roles);
	});

	return finalRoutes;
}

/**
 * @description Determine if a route has access permissions.
 */
function hasAuthority(route: AppRouteRecordRaw, accesses: string[]) {
	const authority = route.handle?.roles;
	if (!authority) {
		return true;
	}
	return accesses.some(value => authority.includes(value));
}
