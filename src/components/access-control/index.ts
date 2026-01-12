import type { ReactNode } from "react";

import { useAccess } from "#src/hooks/use-access";

interface AccessControlProps {
	/**
	 * @description Permission type, defaults to "code".
	 */
	type?: "code" | "role"
	/**
	 * @description Permission value, can be a string or an array of strings.
	 */
	codes?: string | string[]
	children?: ReactNode
	/**
	 * @description Displayed when there is no permission. By default, nothing is displayed if there is no permission.
	 */
	fallback?: ReactNode
}

/**
 * @description Permission verification component.
 * @param AccessControlProps Properties of the permission verification component.
 * @returns If the child component exists and the provided permission value is valid, the child component is returned; otherwise, null is returned.
 */
export function AccessControl({ type = "code", codes, children, fallback }: AccessControlProps) {
	const { hasAccessByCodes, hasAccessByRoles } = useAccess();

	if (!children)
		return null;

	if (!type || type === "code") {
		return hasAccessByCodes(codes) ? children : fallback;
	}

	if (type === "role") {
		return hasAccessByRoles(codes) ? children : fallback;
	}

	return fallback;
}
