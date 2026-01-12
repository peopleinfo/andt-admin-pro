import type { ButtonProps } from "antd";
import type { RefObject } from "react";
import { BasicButton } from "#src/components/basic-button";
import { FullscreenExitOutlined, FullscreenOutlined } from "@ant-design/icons";

import { useFullscreen } from "ahooks";

export interface FullscreenButtonProps extends Omit<ButtonProps, "target"> {
	target: HTMLElement | (() => Element) | RefObject<Element>
	fullscreenIcon?: React.ReactNode
	fullscreenExitIcon?: React.ReactNode
}

/**
 * @description Fullscreen button component.
 * @param target The target element to be displayed in fullscreen.
 * @param fullscreenIcon The icon displayed when entering fullscreen.
 * @param fullscreenExitIcon The icon displayed when exiting fullscreen.
 * @param restProps Other properties.
 * @returns The fullscreen button component.
 */
export const FullscreenButton: React.FC<FullscreenButtonProps> = ({
	target,
	fullscreenIcon,
	fullscreenExitIcon,
	...restProps
}) => {
	const [isFullscreen, { toggleFullscreen }] = useFullscreen(target);

	return (
		<BasicButton
			type="text"
			{...restProps}
			icon={!isFullscreen ? (fullscreenIcon ?? <FullscreenOutlined />) : (fullscreenExitIcon ?? <FullscreenExitOutlined />)}
			onClick={toggleFullscreen}
		/>
	);
};
