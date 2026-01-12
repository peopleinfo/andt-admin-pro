import type { HTMLAttributes, PropsWithChildren } from "react";

import { cn } from "#src/utils/cn";

type BasicContentProps = PropsWithChildren<HTMLAttributes<HTMLDivElement>>;

export function BasicContent(props: BasicContentProps) {
	const { className, children, ...rest } = props;

	return (
		<div className={cn("p-4", className)} {...rest}>
			{children}
		</div>
	);
}
