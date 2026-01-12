/**
 * Checks if the current operating system is Windows.
 *
 * Determines the OS by checking the navigator.userAgent string.
 */
export function isWindowsOs() {
	const windowsRegex = /windows|win32/i;
	return windowsRegex.test(navigator.userAgent);
}
