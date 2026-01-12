export interface MenuItemType {
	/**
	 * @description Parent menu id.
	 */
	parentId: string
	/**
	 * @description Menu id.
	 */
	id: number
	/**
	 * @description Menu type (0 menu, 1 iframe, 2 external link, 3 button).
	 */
	menuType: 0 | 1 | 2 | 3
	/**
	 * @description Menu name.
	 */
	name: string
	/**
	 * @description Route path.
	 */
	path: string
	/**
	 * @description Component path.
	 */
	component: string
	/**
	 * @description Menu order.
	 */
	order: number
	/**
	 * @description Menu icon.
	 */
	icon: string
	/**
	 * @description Active path.
	 */
	currentActiveMenu: string
	/**
	 * @description Iframe URL.
	 */
	iframeLink: string
	/**
	 * @description Cache page.
	 */
	keepAlive: number
	/**
	 * @description External link URL.
	 */
	externalLink: string
	/**
	 * @description Hide in menu.
	 */
	hideInMenu: number
	/**
	 * @description Ignore access control.
	 */
	ignoreAccess: number
	/**
	 * @description Status (0 disabled, 1 enabled).
	 */
	status: 1
	createTime: number
	updateTime: number
}
