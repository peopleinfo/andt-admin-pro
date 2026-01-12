import type { KyResponse, Options } from "ky";
import { fetchRefreshToken } from "#src/api/user";

import { useAuthStore } from "#src/store/auth";
import ky from "ky";
import { AUTH_HEADER } from "./constants";
import { goLogin } from "./go-login";

let isRefreshing = false;

/**
 * Refreshes the token and retries the request.
 *
 * @param request Request object
 * @param options Request options
 * @param refreshToken Refresh token
 * @returns Response object
 * @throws Throws an error when token refresh fails
 */
export async function refreshTokenAndRetry(request: Request, options: Options, refreshToken: string) {
	if (!isRefreshing) {
		isRefreshing = true;
		try {
			// Call fetchRefreshToken to get new token and refreshToken
			const freshResponse = await fetchRefreshToken({ refreshToken });
			// Extract new token from response
			const newToken = freshResponse.result.token;
			// Extract new refreshToken from response
			const newRefreshToken = freshResponse.result.refreshToken;
			// Save new token and refreshToken to auth store
			useAuthStore.setState({ token: newToken, refreshToken: newRefreshToken });
			// Notify subscribers that token has been refreshed
			onRefreshed(newToken);

			// Set Authorization header with new token
			// Retry current request
			request.headers.set(AUTH_HEADER, `Bearer ${newToken}`);
			// Re-send request with new token
			return ky(request, options);
		}
		catch (error) {
			// Notify subscribers that token refresh failed
			// Refresh token authentication failed, reject all pending requests
			onRefreshFailed(error);
			// Redirect to login page
			goLogin();
			// Throw error
			throw error;
		}
		finally {
			// Reset isRefreshing regardless of outcome
			isRefreshing = false;
		}
	}
	else {
		// Wait for token refresh to complete
		return new Promise<KyResponse>((resolve, reject) => {
			// Add subscriber for token refresh
			addRefreshSubscriber({
				// When token refresh succeeds, update headers and retry request
				resolve: async (newToken) => {
					request.headers.set(AUTH_HEADER, `Bearer ${newToken}`);
					resolve(ky(request, options));
				},
				// When token refresh fails, reject the current Promise
				reject,
			});
		});
	}
}

// Array to store subscribers waiting for token refresh
// Each subscriber contains resolve and reject methods
let refreshSubscribers: Array<{
	resolve: (token: string) => void // Success callback with new token
	reject: (error: any) => void // Failure callback with error
}> = [];

/**
 * Notify all waiting subscribers when token refresh is successful.
 * Iterate through subscribers and call resolve with new token.
 * Clear subscribers list after notification.
 *
 * @param token Refreshed token string
 */
function onRefreshed(token: string) {
	refreshSubscribers.forEach(subscriber => subscriber.resolve(token));
	refreshSubscribers = []; // Clear subscribers list
}

/**
 * Notify all waiting subscribers when token refresh fails.
 * Iterate through subscribers and call reject with error.
 * Clear subscribers list.
 *
 * @param error Error information from refresh failure
 */
function onRefreshFailed(error: any) {
	refreshSubscribers.forEach(subscriber => subscriber.reject(error));
	refreshSubscribers = []; // Clear subscribers list
}

/**
 * Add a new subscriber to the list.
 * Subscriber object should contain resolve and reject methods.
 *
 * @param subscriber Subscriber object with resolve and reject methods
 */
function addRefreshSubscriber(subscriber: {
	resolve: (token: string) => void // Success callback
	reject: (error: any) => void // Failure callback
}) {
	refreshSubscribers.push(subscriber); // Push new subscriber to the list
}
