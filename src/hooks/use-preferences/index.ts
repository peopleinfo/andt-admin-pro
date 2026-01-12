import { DEFAULT_PREFERENCES, usePreferencesStore } from "#src/store/preferences";
import { isDarkTheme } from "#src/utils/is-dark-theme";
import { isLightTheme } from "#src/utils/is-light-theme";

import { useMemo } from "react";

/**
 * Wraps user preference settings. Includes convenience variables that do not need to be stored in localStorage.
 *
 * @returns Returns an object containing user preferences, including theme, whether it is default, dark theme, and light theme.
 */
export function usePreferences() {
	const preferences = usePreferencesStore();
	const { theme } = preferences;

	// Whether the preferences are set to default values
	const isDefault = useMemo(() => {
		return Object.entries(DEFAULT_PREFERENCES).every(([key, value]) => {
			return preferences[key as keyof typeof preferences] === value;
		});
	}, [preferences]);

	return {
		...preferences,
		isDefault,
		isDark: isDarkTheme(theme),
		isLight: isLightTheme(theme),
	};
}
