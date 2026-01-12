/**
 * Determines whether the current theme is dark.
 *
 * @param theme Theme name, can be 'dark', 'light', or 'auto'
 * @returns Returns true if the current theme is dark, otherwise returns false
 */
export function isDarkTheme(theme: string) {
	let dark = theme === "dark";
	if (theme === "auto") {
		dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
	}
	return dark;
}
