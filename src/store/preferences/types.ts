import type {
	MIXED_NAVIGATION,
	SIDE_NAVIGATION,
	TOP_NAVIGATION,
	TWO_COLUMN_NAVIGATION,
} from "#src/layout/widgets/preferences/blocks/layout/constants";

import type { LanguageType } from "#src/locales";
import type { MenuProps } from "antd";

/**
 * @description Login page layout
 */
export type PageLayoutType = "layout-left" | "layout-center" | "layout-right";
/**
 * @description Tabbar style
 */
export type TabsStyleType = "brisk" | "card" | "chrome" | "plain";

/**
 * @description Theme type
 */
export type ThemeType = "dark" | "light" | "auto";

/**
 * @description Animation type
 */
interface AnimationState {
	/**
	 * @description Whether to enable transition animation
	 * @default true
	 */
	transitionProgress: boolean
	/**
	 * @description Whether to enable loading animation
	 * @default true
	 */
	transitionLoading: boolean
	/**
	 * @description Whether to enable animation
	 * @default true
	 */
	transitionEnable: boolean
	/**
	 * @description Transition animation name
	 * @default "fade-slide"
	 */
	transitionName: string
}

export type NavigationType =
  | typeof SIDE_NAVIGATION
  | typeof TOP_NAVIGATION
  | typeof TWO_COLUMN_NAVIGATION
  | typeof MIXED_NAVIGATION;
export type BuiltinThemeType =
  | "red"
  | "volcano"
  | "orange"
  | "gold"
  | "yellow"
  | "lime"
  | "green"
  | "cyan"
  | "blue"
  | "geekblue"
  | "purple"
  | "magenta"
  | "gray"
  | "custom";

interface LayoutState {
	navigationStyle: NavigationType
}

export interface GeneralState {
	/**
	 * @description Whether to enable watermark
	 * @default false
	 */
	watermark: boolean
	/**
	 * @description Watermark content
	 * @default ""
	 */
	watermarkContent: string
	/**
	 * @description BackTop makes it easy to go back to the top of the page.
	 * @default true
	 */
	enableBackTopButton: boolean
	/**
	 * @description Login page layout configuration
	 * @default "layout-right"
	 */
	pageLayout: PageLayoutType
	/**
	 * @description Enable frontend route permissions
	 * @default false
	 */
	enableFrontendAceess: boolean
	/**
	 * @description Enable backend route permissions
	 * @default true
	 */
	enableBackendAccess: boolean

	/**
	 * @description Current language
	 * @default "zh-CN"
	 */
	language: LanguageType
	/**
	 * @description Whether to enable dynamic title
	 * @default true
	 */
	enableDynamicTitle: boolean
	/**
	 * @description Whether to enable update check
	 * @default true
	 */
	enableCheckUpdates: boolean
	/**
	 * @description Polling time, unit: minute, default 1 minute
	 * @default 1
	 */
	checkUpdatesInterval: number
}

export interface SidebarState {
	/**
	 * Whether the sidebar is visible
	 * @default true
	 */
	sidebarEnable?: boolean
	/**
	 * Sidebar menu width
	 * @default 210
	 */
	sidebarWidth: number
	/**
	 * Sidebar menu collapsed width
	 * @default 56
	 */
	sideCollapsedWidth: number
	/**
	 * Sidebar menu collapsed state
	 * @default false
	 */
	sidebarCollapsed: boolean
	/**
	 * Whether to show title when sidebar menu is collapsed
	 * @default true
	 */
	sidebarCollapseShowTitle: boolean
	/**
	 * Sidebar menu extra collapsed width
	 * @default 48
	 */
	sidebarExtraCollapsedWidth: number
	/**
	 * Left menu width in two-column layout
	 * @default 80
	 */
	firstColumnWidthInTwoColumnNavigation: number
	/**
	 * Sidebar theme
	 * @default dark
	 */
	sidebarTheme: MenuProps["theme"]
	/**
	 * @description Accordion mode of navigation menu
	 */
	accordion: boolean
}

export interface FooterState {
	enableFooter: boolean
	fixedFooter: boolean
	companyName: string
	companyWebsite: string
	copyrightDate: string
	ICPNumber: string
	ICPLink: string
}

export interface PreferencesState
	extends AnimationState,
	LayoutState,
	GeneralState,
	SidebarState,
	FooterState {
	/* ================== Theme ================== */
	/**
	 * @description Current theme
	 * @default "auto"
	 */
	theme: ThemeType
	/**
	 * @description Whether to enable color-blind mode
	 * @default false
	 */
	colorBlindMode: boolean
	/**
	 * @description Whether to enable gray mode
	 * @default false
	 */
	colorGrayMode: boolean
	/**
	 * @description Theme radius value
	 * @default 6
	 */
	themeRadius: number
	/**
	 * @description Theme color
	 * @default "#1677ff" - blue
	 */
	themeColorPrimary: string
	/**
	 * @description Builtin theme
	 * @default "blue"
	 */
	builtinTheme: BuiltinThemeType
	/* ================== Theme ================== */

	/* ================== Tabbar ================== */
	/**
	 * @description Tabbar style
	 * @default "chrome"
	 */
	tabbarStyleType: TabsStyleType
	/**
	 * @description Whether to enable tabbar
	 * @default true
	 */
	tabbarEnable: boolean
	/**
	 * @description Whether to show tabbar icon
	 * @default true
	 * @todo To be implemented
	 */
	tabbarShowIcon: boolean
	/**
	 * @description Whether to persist tabbar
	 * @default true
	 */
	tabbarPersist: boolean
	/**
	 * @description Whether to drag tabbar
	 * @default true
	 * @todo To be implemented
	 */
	tabbarDraggable: boolean
	/**
	 * @description Whether to show more
	 * @default true
	 */
	tabbarShowMore: boolean
	/**
	 * @description Whether to show maximize
	 * @default true
	 */
	tabbarShowMaximize: boolean
	/* ================== Tabbar ================== */
}
