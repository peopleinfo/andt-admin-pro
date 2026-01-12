import type { UserInfoType } from "#src/api/user/types";
import { fetchUserInfo } from "#src/api/user";

import { create } from "zustand";

const initialState = {
	id: "",
	avatar: "",
	username: "",
	email: "",
	phoneNumber: "",
	description: "",
	roles: [],
	// menus: [],
};

type UserState = UserInfoType;

interface UserAction {
	getUserInfo: () => Promise<UserInfoType>
	reset: () => void
};

/**
 * @description User state management.
 */
export const useUserStore = create<UserState & UserAction>()(
	set => ({
		...initialState,

		/**
		 * @description Fetch user information.
		 */
		getUserInfo: async () => {
			const response = await fetchUserInfo();
			set({
				...response.result,
			});
			return response.result;
		},

		/**
		 * @description Reset state.
		 */
		reset: () => {
			return set({
				...initialState,
			});
		},
	}),
);
