import type { MenuProps } from "antd";

import { BasicButton } from "#src/components/basic-button";
import { cn } from "#src/utils/cn";

import { DownOutlined } from "@ant-design/icons";
import { Dropdown } from "antd";
import { useState } from "react";

import { useDropdownMenu } from "../hooks/use-dropdown-menu";

/**
 * @description Props for the TabOptions component.
 * @interface TabOptionsProps
 * @property {string} activeKey - The key of the currently active tab.
 */
interface TabOptionsProps {
	activeKey: string
	className?: string
}

/**
 * @description TabOptions component.
 * Used to display the dropdown menu for tab operations.
 * @param {TabOptionsProps} props - Component properties.
 * @returns {JSX.Element} TabOptions component.
 */
export function TabOptions({ activeKey, className }: TabOptionsProps) {
	const [isOpen, setIsOpen] = useState(false);
	const [items, onClickMenu] = useDropdownMenu();

	/**
	 * @description Handle changes in the display status of the dropdown menu.
	 * @param {boolean} open - Whether the menu is open.
	 */
	const onOpenChange = (open: boolean) => {
		setIsOpen(open);
	};

	/**
	 * @description Handle menu item click events.
	 * @param {object} param - Click event parameters.
	 * @param {string} param.key - The key of the clicked menu item.
	 */
	const onClick: MenuProps["onClick"] = ({ key }) => {
		onClickMenu(key, activeKey);
		setIsOpen(false);
	};

	return (
		<Dropdown
			trigger={["click"]}
			menu={{ items: items(activeKey), onClick }}
			open={isOpen}
			onOpenChange={onOpenChange}
		>
			<BasicButton
				className={cn(className)}
				size="middle"
				type="text"
				icon={<DownOutlined />}
			/>
		</Dropdown>
	);
}
