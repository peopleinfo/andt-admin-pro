import { isObject } from "#src/utils/is";
import { message } from "#src/utils/static-antd";

/**
 * Handles error responses.
 *
 * @param response Response object
 * @returns Response object
 */
export async function handleErrorResponse(response: Response) {
	try {
		// Parse response content as JSON
		const data = await response.json();

		// Check if parsed data is an object
		if (isObject(data)) {
			// Cast parsed data to object with potential error messages
			const json = data as { errorMsg?: string, message?: string };

			// If errorMsg or message exists, display it; otherwise, display status text
			message.error(json.errorMsg || json.message || response.statusText);
		}
		else {
			// If not an object, display response status text
			message.error(response.statusText);
		}
	}
	catch (e) {
		// If JSON parsing fails, log error to console
		console.error("Error parsing JSON:", e);

		// Display response status text as error
		message.error(response.statusText);
	}

	// Return response object
	return response;
}
