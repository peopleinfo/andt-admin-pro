import { fetchAsyncRoutes } from "#src/api/user";
import { useCurrentRoute } from "#src/hooks/use-current-route";
import { hideLoading } from "#src/plugins/hide-loading";
import { setupLoading } from "#src/plugins/loading";
import { exception403Path, exception404Path, exception500Path, loginPath } from "#src/router/extra-info";
import { accessRoutes, whiteRouteNames } from "#src/router/routes";
import { isSendRoutingRequest } from "#src/router/routes/config";
import { generateRoutesFromBackend } from "#src/router/utils/generate-routes-from-backend";
import { generateRoutesByFrontend } from "#src/router/utils/generate-routes-from-frontend";
import { useAccessStore } from "#src/store/access";
import { useAuthStore } from "#src/store/auth";
import { usePreferencesStore } from "#src/store/preferences";
import { useUserStore } from "#src/store/user";

import { useEffect } from "react";
import { matchRoutes, Navigate, useLocation, useNavigate, useSearchParams } from "react-router";

import { removeDuplicateRoutes } from "./utils";

/**
 * @description Route whitelist:
 * 1. No permission verification required.
 * 2. Will not trigger requests for user information, etc.
 * @example "privacy-policy", "terms-of-service", etc.
 */
const noLoginWhiteList = Array.from(whiteRouteNames).filter(item => item !== loginPath);

interface AuthGuardProps {
	children?: React.ReactNode
}

/**
 * @description AuthGuard component for permission verification. The order of logic is critical.
 */
export function AuthGuard({ children }: AuthGuardProps) {
	const navigate = useNavigate();
	const [searchParams] = useSearchParams();
	const currentRoute = useCurrentRoute();
	const { pathname, search } = useLocation();
	const isLogin = useAuthStore(state => Boolean(state.token));
	const isAuthorized = useUserStore(state => Boolean(state.id));
	const getUserInfo = useUserStore(state => state.getUserInfo);
	const userRoles = useUserStore(state => state.roles);
	const { setAccessStore, isAccessChecked, routeList } = useAccessStore();
	const { enableBackendAccess, enableFrontendAceess } = usePreferencesStore(state => state);

	const isPathInNoLoginWhiteList = noLoginWhiteList.includes(pathname);

	/**
	 * @description Asynchronously fetch user information and route configuration.
	 */
	useEffect(() => {
		async function fetchUserInfoAndRoutes() {
			/**
			 * @description Show loading to prevent flicker during redirect.
			 */
			setupLoading();

			/**
			 * @description Initialize promises array.
			 */
			const promises = [];

			/**
			 * @description Fetch user information.
			 */
			promises.push(getUserInfo());

			/**
			 * @description If backend routing is enabled and routes are fetched from a separate API.
			 */
			if (enableBackendAccess && isSendRoutingRequest) {
				promises.push(fetchAsyncRoutes());
			}

			const results = await Promise.allSettled(promises);
			const [userInfoResult, routeResult] = results;
			const routes = [];
			const latestRoles = [];

			/**
			 * @description Extract roles from the user info API response.
			 */
			if (userInfoResult.status === "fulfilled" && "roles" in userInfoResult.value) {
				latestRoles.push(...userInfoResult.value?.roles ?? []);
			}

			/**
			 * @description If backend routing is enabled and routes are included in the user info API response.
			 */
			if (enableBackendAccess && !isSendRoutingRequest && userInfoResult.status === "fulfilled" && "menus" in userInfoResult.value) {
				routes.push(...await generateRoutesFromBackend(userInfoResult.value?.menus ?? []));
			}

			/**
			 * @description If backend routing is enabled and routes are fetched from a separate API.
			 */
			if (enableBackendAccess && isSendRoutingRequest && routeResult.status === "fulfilled" && "result" in routeResult.value) {
				routes.push(...await generateRoutesFromBackend(routeResult.value?.result ?? []));
			}

			/**
			 * @description If frontend routing is enabled.
			 */
			if (enableFrontendAceess) {
				routes.push(...generateRoutesByFrontend(accessRoutes, latestRoles));
			}

			const uniqueRoutes = removeDuplicateRoutes(routes);
			setAccessStore(uniqueRoutes);

			const hasError = results.some(result => result.status === "rejected");
			/**
			 * @description Handle network request failures by redirecting to the 500 page.
			 */
			if (hasError) {
				const unAuthorized = results.some((result: any) => result.reason.response.status === 401);
				if (!unAuthorized) {
					return navigate(exception500Path);
				}
			}

			/**
			 * @description Replace current route to trigger re-matching after dynamic routes are added.
			 * 1. Browser navigates to a dynamic route like /system/user.
			 * 2. Route is not yet added, so it matches the fallback (*) route.
			 * 3. After adding dynamic routes, use replace to force re-matching to /system/user.
			 * Reference: https://router.vuejs.org/guide/advanced/dynamic-routing#Adding-routes
			 */
			navigate(`${pathname}${search}`, {
				replace: true,
				/**
				 * @description Use flushSync to prevent 404 page flicker during route replacement.
				 */
				flushSync: true,
			});
		}
		/**
		 * @description Execute user info and route fetching only if:
		 * 1. Not in the route whitelist.
		 * 2. Logged in.
		 * 3. User info and routes are not yet loaded.
		 */
		if (!whiteRouteNames.includes(pathname) && isLogin && !isAuthorized) {
			fetchUserInfoAndRoutes();
		}
	}, [pathname, isLogin, isAuthorized]);

	/**
	 * @description Handle route whitelist.
	 * @see {noLoginWhiteList}
	 */
	if (isPathInNoLoginWhiteList) {
		hideLoading();
		return children;
	}

	/**
	 * @description Handling logic for unauthenticated users.
	 */
	/* --------------- Start ------------------ */
	if (!isLogin) {
		hideLoading();
		// If not logged in and not on the login page, redirect to login.
		if (pathname !== loginPath) {
			// Include current path as redirect parameter if it's not the root.
			const redirectPath = pathname.length > 1 ? `${loginPath}?redirect=${pathname}${search}` : loginPath;
			return (
				<Navigate
					to={redirectPath}
					replace
				/>
			);
		}
		// Stay on the login page if not logged in.
		else {
			return children;
		}
	}
	/* --------------- End ------------------ */

	/**
	 * @description Handling logic for authenticated users.
	 */
	/* --------------- Start ------------------ */

	/**
	 * @description If logged in and attempting to access the login page, redirect to home.
	 */
	if (pathname === loginPath) {
		/**
		 * @example login?redirect=/system/user
		 */
		const redirectPath = searchParams.get("redirect");
		if (redirectPath?.length && redirectPath !== pathname) {
			return (
				<Navigate
					to={redirectPath}
					replace
				/>
			);
		}
		return (
			<Navigate
				to={import.meta.env.VITE_BASE_HOME_PATH}
				replace
			/>
		);
	}

	/**
	 * @description Wait for user information to be loaded.
	 */
	if (!isAuthorized) {
		return null;
	}
	/**
	 * @description Wait for route information to be checked.
	 */
	if (!isAccessChecked) {
		return null;
	}

	/**
	 * @description Hide loading animation.
	 */
	hideLoading();

	/**
	 * @description If accessing the root route, redirect to the home page after user info is loaded.
	 * This prevents duplicate user info requests.
	 * Note: pathname is relative to import.meta.env.BASE_URL.
	 */
	if (pathname === "/") {
		return (
			<Navigate
				to={import.meta.env.VITE_BASE_HOME_PATH}
				replace
			/>
		);
	}

	/* --------------- End ------------------ */

	/**
	 * @description Route permission verification.
	 */
	const routeRoles = currentRoute?.handle?.roles;
	const ignoreAccess = currentRoute?.handle?.ignoreAccess;

	/**
	 * @description Skip verification if ignoreAccess is true.
	 */
	if (ignoreAccess === true) {
		return children;
	}

	const matches = matchRoutes(
		routeList,
		pathname,
		/**
		 * @description pathname is relative to BASE_URL, so basename is not needed here.
		 */
	) ?? [];

	const hasChildren = matches[matches.length - 1]?.route?.children?.filter(item => !item.index)?.length;
	/**
	 * @description If the current route has child routes, redirect to the 404 page.
	 */
	if (hasChildren && hasChildren > 0) {
		return (
			<Navigate
				to={exception404Path}
				replace
			/>
		);
	}

	/**
	 * @description Role-based permission check.
	 */
	const hasRoutePermission = userRoles.some(role => routeRoles?.includes(role));
	/**
	 * @description Permission verification logic:
	 * 1. If no roles are defined on the route, it's considered public (same as ignoreAccess: true).
	 * 2. If roles are defined but the user doesn't have any of them, redirect to the 403 page.
	 */
	if (routeRoles && routeRoles.length && !hasRoutePermission) {
		return (
			<Navigate
				to={exception403Path}
				replace
			/>
		);
	}

	return children;
}

/**
 * @description Steps to verify correct route navigation:
 * 1. Not logged in, access the login route.
 * 2. Not logged in, access a non-login route.
 * 3. Logged in, log out using the system, then log in again.
 * 4. Select a non-home page, clear localStorage in dev tools, refresh, then log in.
 * 5. Logged in, access the login route.
 * 6. Logged in, access a non-login route.
 * 7. Logged in, access http://localhost:3333, should redirect to /home, user API called once.
 * 8. Logged in, access http://localhost:3333/, should redirect to /home, user API called once.
 * 9. Logged in, access http://localhost:3333/home, should redirect to /home, user API called once.
 */
