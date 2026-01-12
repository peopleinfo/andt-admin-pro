import type { AppRouteRecordRaw, RouteFileModule } from "#src/router/types";

import { loginPath } from "#src/router/extra-info";
import { ascending } from "#src/router/utils/ascending";
import { mergeRouteModules } from "#src/router/utils/merge-route-modules";
import { traverseTreeValues } from "#src/utils/tree";
import { coreRoutes } from "./core";

/**
 * @description External route files.
 */
export const externalRouteFiles: RouteFileModule = import.meta.glob("./external/**/*.ts", { eager: true });

/**
 * @description Frontend static route files.
 */
export const staticRouteFiles: RouteFileModule = import.meta.glob("./static/**/*.ts", { eager: true });

/**
 * @description Backend dynamic route files.
 */
export const dynamicRouteFiles: RouteFileModule = import.meta.glob("./modules/**/*.ts", { eager: true });

/**
 * @description External routes:
 * 1. No permission verification required.
 * 2. No requests triggered (e.g., user info API).
 * @example "privacy-policy", "terms-of-service", etc.
 */
export const externalRoutes: AppRouteRecordRaw[] = mergeRouteModules(externalRouteFiles);

/**
 * @description Dynamic routes.
 */
export const dynamicRoutes: AppRouteRecordRaw[] = mergeRouteModules(dynamicRouteFiles);

/**
 * @description Static routes.
 */
export const staticRoutes: AppRouteRecordRaw[] = mergeRouteModules(staticRouteFiles);

/**
 * @description Basic route list, consisting of core routes and external routes, which always exist in the system.
 */
const baseRoutes = ascending([
	...coreRoutes,
	...externalRoutes,
]);

/**
 * @description Permission route list, including dynamic routes and static routes.
 */
const accessRoutes = [
	...dynamicRoutes,
	...staticRoutes,
];

/**
 * @description Route whitelist:
 * 1. No permission verification required.
 * 2. No requests triggered (e.g., user info API).
 * @example "privacy-policy", "terms-of-service", etc.
 */
const whiteRouteNames = [
	loginPath,
	...traverseTreeValues(externalRoutes, route => route.path),
];

export {
	accessRoutes,
	baseRoutes,
	whiteRouteNames,
};
