import type { AuthType, LoginInfo } from "#src/api/user/types";

import { fetchLogin, fetchLogout } from "#src/api/user";
import { useAccessStore } from "#src/store/access";
import { useTabsStore } from "#src/store/tabs";
import { useUserStore } from "#src/store/user";
import { getAppNamespace } from "#src/utils/get-app-namespace";

import { create } from "zustand";
import { persist } from "zustand/middleware";

const initialState = {
	token: "",
	refreshToken: "",
};

type AuthState = AuthType;

interface AuthAction {
	login: (loginPayload: LoginInfo) => Promise<void>
	logout: () => Promise<void>
	reset: () => void
};

/**
 * @description Authentication state management.
 */
export const useAuthStore = create<AuthState & AuthAction>()(
	persist((set, get) => ({
		...initialState,

		/**
		 * @description Login action.
		 */
		login: async (loginPayload) => {
			const response = await fetchLogin(loginPayload);
			set({
				...response.result,
			});
		},

		/**
		 * @description Logout action.
		 */
		logout: async () => {
			/**
			 * @description 1. Log out.
			 */
			await fetchLogout();

			/**
			 * @description 2. Clear token and other information.
			 */
			get().reset();
		},

		/**
		 * @description Reset authentication state.
		 */
		reset: () => {
			/**
			 * @description Clear token.
			 */
			set({
				...initialState,
			});

			/**
			 * @description Clear user information.
			 * @see {@link https://github.com/pmndrs/zustand?tab=readme-ov-file#read-from-state-in-actions | Read from state in actions}
			 */
			useUserStore.getState().reset();

			/**
			 * @description Clear permission information.
			 * @see https://github.com/pmndrs/zustand?tab=readme-ov-file#readingwriting-state-and-reacting-to-changes-outside-of-components
			 */
			useAccessStore.getState().reset();

			/**
			 * @description Clear tabs.
			 */
			useTabsStore.getState().resetTabs();

			/**
			 * @description Clear keepAlive cache.
			 * In the container-layout component, the keepAlive cache is automatically refreshed based on openTabs.
			 */
		},
	}), { name: getAppNamespace("access-token") }),
);
