import type { ReactNode } from "react";
import type { IndexRouteObject, NonIndexRouteObject, createBrowserRouter as RemixRouter } from "react-router";

export interface IndexRouteMeta extends Omit<IndexRouteObject, "id"> {
	redirect?: string
	handle: RouteMeta
}
export interface NonIndexRouteMeta extends Omit<NonIndexRouteObject, "id"> {
	redirect?: string
	handle: RouteMeta
	children?: AppRouteRecordRaw[]
}

export type AppRouteRecordRaw = IndexRouteMeta | NonIndexRouteMeta;

export interface RouteMeta {
	/**
	 * @description Route title, usually used for page title or sidebar menu display.
	 */
	title: ReactNode

	/**
	 * @description Menu icon, used for the icon display of sidebar menu items.
	 */
	icon?: ReactNode

	/**
	 * @description Menu order, used to control the display order of the sidebar menu.
	 */
	order?: number

	/**
	 * @description Permissions for the page. Only users with the corresponding permissions can access the page. If not configured, no permission is required.
	 */
	roles?: string[]

	/**
	 * @description Button-level permissions within the page, used to control the display and hiding of buttons within the page.
	 */
	permissions?: string[]

	/**
	 * @description Whether to enable page caching. When enabled, the page will be cached and not reloaded. Only effective when tabs are enabled.
	 * @default true
	 */
	keepAlive?: boolean

	/**
	 * @description Whether to hide in the menu, used to control certain routes not to be displayed in the sidebar menu.
	 */
	hideInMenu?: boolean

	/**
	 * @description iframe link, used if the route needs to load an external page in an iframe.
	 */
	iframeLink?: string

	/**
	 * @description External link, opens directly in a new tab when clicked.
	 */
	externalLink?: string

	/**
	 * @description Whether to ignore permissions for the page, allowing direct access.
	 */
	ignoreAccess?: boolean

	/**
	 * @description Specify the currently active menu, suitable for activating the parent menu in dynamic routing scenarios.
	 * @example When navigating from the parent route '/user/info' to the child route '/user/info/1', you can manually specify to highlight the parent menu '/user/info'.
	 */
	currentActiveMenu?: string

	/**
	 * @description Indicates that the current route was obtained from a backend API.
	 */
	backstage?: boolean
}

export type ReactRouterType = ReturnType<typeof RemixRouter>;
export type RouterSubscriber = Parameters<ReactRouterType["subscribe"]>[0];
export type RouterState = ReactRouterType["state"];
export type RouterNavigate = ReactRouterType["navigate"];

/**
 * @description Use type aliases to extract common types.
 */
export type RouteFileModule = Record<string, { default: AppRouteRecordRaw[] }>;
