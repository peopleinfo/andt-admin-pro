/**
 * @description When backend routing is enabled, determines whether to send a separate request to fetch routing data.
 *
 * If set to false, routing data will not be fetched via a separate request, but instead will be extracted from the user details API.
 * If set to true, a separate request will be sent to fetch routing data.
 */
export const isSendRoutingRequest = true;
