import type { LanguageType } from "#src/locales";
import { usePreferencesStore } from "#src/store/preferences";

import { useCallback, useMemo } from "react";
import { useTranslation } from "react-i18next";

/**
 * @description Custom hook for language management.
 */
export function useLanguage() {
	const { i18n } = useTranslation();
	const { changeLanguage } = usePreferencesStore();

	/**
	 * @description Handle language change.
	 */
	const handleChangeLanguage = useCallback(
		async (locale: LanguageType) => {
			/**
			 * @description Update language in preferences store.
			 */
			changeLanguage(locale);
			/**
			 * @description Update react-i18next language.
			 */
			await i18n.changeLanguage(locale);
		},
		[changeLanguage, i18n],
	);

	return useMemo(
		() => ({
			language: i18n.language as LanguageType,
			setLanguage: handleChangeLanguage,
		}),
		[handleChangeLanguage, i18n.language],
	);
}
