import { useGlobalStore } from "#src/store/global";

// Global variable to track the number of active requests
let requestCount = 0;

export const globalProgress = {
	/**
	 * Start request.
	 *
	 * If request count is 0, show global loading animation and increment count.
	 */
	start() {
		if (requestCount === 0) {
			// Show global loading animation
			useGlobalStore.getState().openGlobalSpin();
		}
		// Increment request count
		requestCount++;
	},

	/**
	 * Callback function after request completion.
	 *
	 * @description Decrement request count, ensuring it doesn't go below 0.
	 *              If request count reaches 0, hide global loading animation.
	 */
	done() {
		// Decrement request count, ensuring it stays non-negative
		requestCount = Math.max(requestCount - 1, 0);
		if (requestCount === 0) {
			// Hide global loading animation
			useGlobalStore.getState().closeGlobalSpin();
		}
	},

	/**
	 * Force finish all requests.
	 *
	 * Set request count to 0 and hide global loading animation.
	 */
	forceFinish() {
		// Reset request count to 0
		requestCount = 0;
		// Hide global loading animation
		useGlobalStore.getState().closeGlobalSpin();
	},
};
