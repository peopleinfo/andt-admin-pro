import { useMemo } from "react";
import { useMatches } from "react-router";

/**
 * @description Get the current route information.
 * @returns {AggrRouteMatch} The matching result of the current route.
 */
export function useCurrentRoute() {
	const matches = useMatches();

	const currentRoute = useMemo(() => {
		const match = matches[matches.length - 1];

		return match;
	}, [matches, location]);

	return currentRoute;
}
