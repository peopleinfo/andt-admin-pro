/**
 * @description Menu item type definition.
 */
export interface MenuItemType {
	/**
	 * @description Menu path, unique identifier for the item.
	 */
	key: string
	/**
	 * @description Menu item title.
	 */
	label: React.ReactNode
	/**
	 * @description Sub-menu items.
	 */
	children?: MenuItemType[]
	/**
	 * @description Menu icon.
	 */
	icon?: React.ReactNode
	/**
	 * @description Whether to disable the menu item.
	 * @default false
	 */
	disabled?: boolean
}
