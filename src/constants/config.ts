import type { TFunction } from "i18next";

/**
 * @description: Config items
 */
export const TOKEN = "admin_token"; // Token name
export const LANG = "lang"; // Language
export const EMPTY_VALUE = "-"; // Display for empty values

// Default values for shared components
export const MAX_TAG_COUNT = "responsive"; // Max tag count; "responsive" adapts automatically

// Date formatting
export const DATE_FORMAT = "YYYY-MM-DD";
export const TIME_FORMAT = "YYYY-MM-DD hh:mm:ss";

// Initial pagination data
export const INITIAL_PAGINATION = {
	current: 1,
	pageSize: 20,
};

// Create/Edit title
export const ADD_TITLE = (t: TFunction, title?: string) => t("public.createTitle", { title: title ?? "" });
export const EDIT_TITLE = (t: TFunction, name: string, title?: string) => `${t("public.editTitle", { title: title ?? "" })}${name ? `(${name})` : ""}`;
