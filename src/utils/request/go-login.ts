import { useAuthStore } from "#src/store/auth";
import { rememberRoute } from "#src/utils/remember-route";

/**
 * Redirect to login page.
 *
 * @returns void
 */
export function goLogin() {
	// Reset auth state
	useAuthStore.getState().reset();
	// Redirect to login page with remembered route info
	window.location.href = `${import.meta.env.BASE_URL}login${rememberRoute()}`;
}
