/**
 * This function has no practical meaning; it only helps the lokalise.i18n-ally
 * plugin provide better language hints.
 *
 * @link https://github.com/i18next/react-i18next/issues/1058
 * The official docs do not cover usage in pure JS/TS files, and there is no
 * better solution at the moment.
 */
export function $t(path: string) {
	return path;
}
