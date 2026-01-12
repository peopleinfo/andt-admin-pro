import { useUserStore } from "#src/store/user";
import { isString } from "#src/utils/is";

import { useMatches } from "react-router";
import { accessControlCodes, AccessControlRoles } from "./constants";

export * from "./constants";

/**
 * @description Access judgment.
 */
export function useAccess() {
	const matches = useMatches();
	const { roles: userRoles } = useUserStore();
	const currentRoute = matches[matches.length - 1];

	/**
	 * @description Determine whether the current route has a specified permission based on permission codes.
	 * @param {string | Array<string>} permission - Permission name(s) in lowercase, e.g., `["add", "delete"]`.
	 * @returns {boolean} Whether it has the specified permission.
	 */
	const hasAccessByCodes = (permission?: string | Array<string>) => {
		if (!permission)
			return false;
		/**
		 * @description Get all custom `code` values from the `handle` field of the current route.
		 */
		const metaAuth = currentRoute?.handle?.permissions;
		if (!metaAuth) {
			return false;
		}
		permission = isString(permission) ? [permission] : permission;
		permission = permission.map(item => item.toLowerCase());
		if (import.meta.env.DEV) {
			/**
			 * @description Validate if permission codes are valid, print warnings for invalid codes.
			 */
			for (const code of permission) {
				if (!Object.values(accessControlCodes).includes(code)) {
					console.warn(`[hasAccessByCodes]: '${code}' is not a valid permission code`);
				}
			}
		}
		const isAuth = metaAuth.some(item => permission.includes(item.toLowerCase()));
		return isAuth;
	};

	/**
	 * @description Determine whether the current user has a specified permission based on roles.
	 * Currently designed to judge by role IDs.
	 * @param {string | Array<string>} roles - Role name(s) in lowercase, e.g., `["admin", "super", "user"]`.
	 * @returns {boolean} Whether it has the specified permission.
	 */
	const hasAccessByRoles = (roles?: string | Array<string>) => {
		if (!roles || !userRoles) {
			return false;
		}
		roles = isString(roles) ? [roles] : roles;
		roles = roles.map(item => item.toLowerCase());
		if (import.meta.env.DEV) {
			/**
			 * @description Validate if roles are valid, print warnings for invalid roles.
			 */
			for (const roleItem of roles) {
				if (!Object.values(AccessControlRoles).includes(roleItem)) {
					console.warn(`[hasAccessByRoles]: '${roleItem}' is not a valid role`);
				}
			}
		}
		const isAuth = userRoles.some(item => roles.includes(item.toLowerCase()));
		return isAuth;
	};

	return { hasAccessByCodes, hasAccessByRoles };
}
