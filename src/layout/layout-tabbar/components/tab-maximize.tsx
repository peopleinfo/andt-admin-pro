import { BasicButton } from "#src/components/basic-button";
import { useTabsStore } from "#src/store/tabs";
import { cn } from "#src/utils/cn";

import { FullscreenExitOutlined, FullscreenOutlined } from "@ant-design/icons";
import { useShallow } from "zustand/shallow";

interface TabMaximizeProps {
	className?: string
}
/**
 * @description Toggle tab maximization / minimization.
 *
 * @returns Returns the button component for tab maximization / minimization.
 */
export function TabMaximize({ className }: TabMaximizeProps) {
	/**
	 * useShallow - it may cause infinite loops in zustand v5
	 * https://github.com/pmndrs/zustand/blob/v5.0.0/docs/migrations/migrating-to-v5.md#requiring-stable-selector-outputs
	 */
	const { isMaximize } = useTabsStore(useShallow(state => ({ isMaximize: state.isMaximize })));
	const { toggleMaximize } = useTabsStore(useShallow(state => ({ toggleMaximize: state.toggleMaximize })));

	/** Toggle maximization / minimization. */
	const onClick = () => {
		toggleMaximize(!isMaximize);
	};

	return (
		<BasicButton
			className={cn(className)}
			type="text"
			size="middle"
			icon={isMaximize ? <FullscreenExitOutlined /> : <FullscreenOutlined />}
			onClick={onClick}
		/>
	);
}
