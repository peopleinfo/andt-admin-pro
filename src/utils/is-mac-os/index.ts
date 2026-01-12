/**
 * Checks if the current operating system is macOS.
 *
 * Determines the OS by checking the navigator.userAgent string.
 */
export function isMacOs() {
	const macRegex = /macintosh|mac os x/i;
	return macRegex.test(navigator.userAgent);
}
