import type { TabPaneProps } from "antd";

import { usePreferencesStore } from "#src/store/preferences";
import { getAppNamespace } from "#src/utils/get-app-namespace";

import { create } from "zustand";
import { persist } from "zustand/middleware";

/**
 * @description Tab item properties interface.
 */
export interface TabItemProps extends Omit<TabPaneProps, "tab"> {
	key: string
	label: React.ReactNode
	/**
	 * @description Whether it can be dragged.
	 */
	draggable?: boolean
	/**
	 * Optional historical state values, such as search and hash, can be stored here.
	 * This state can be accessed in the target route via the useLocation hook.
	 * @see {@link https://reactrouter.com/en/main/hooks/use-navigate#optionsstate | usenavigate - options state}
	 */
	historyState?: Record<string, any>
}

export interface TabStateType extends Omit<TabItemProps, "label"> {
	label: string
	/**
	 * @description The new title of the tab, used to modify the title of the tab.
	 */
	newTabTitle?: React.ReactNode
}

/**
 * @description Initial state.
 */
const initialState = {
	/**
	 * @description Tab collection.
	 */
	openTabs: new Map<string, TabStateType>([]),
	/**
	 * @description The currently active tab.
	 */
	activeKey: "",
	/**
	 * @description Whether it is in a refresh state.
	 */
	isRefresh: false,
	/**
	 * @description Whether the tab is maximized.
	 */
	isMaximize: false,
};

type TabsState = typeof initialState;

/**
 * @description Tab operation methods.
 */
interface TabsAction {
	setIsRefresh: (state: boolean) => void
	addTab: (routePath: string, tabProps: TabStateType) => void
	insertBeforeTab: (routePath: string, tabProps: TabStateType) => void
	removeTab: (routePath: string) => void
	closeRightTabs: (routePath: string) => void
	closeLeftTabs: (routePath: string) => void
	closeOtherTabs: (routePath: string) => void
	closeAllTabs: () => void
	setActiveKey: (routePath: string) => void
	resetTabs: () => void
	changeTabOrder: (from: number, to: number) => void
	toggleMaximize: (state: boolean) => void
	setTableTitle: (routePath: string, title: string) => void
	resetTableTitle: (routePath: string) => void
};

/**
 * @description Tab state management.
 */
export const useTabsStore = create<TabsState & TabsAction>()(
	persist(
		set => ({
			...initialState,

			/**
			 * @description Set whether the tab is in a refresh state.
			 */
			setIsRefresh: (state: boolean) => {
				set({ isRefresh: state });
			},

			/**
			 * @description Set the tab.
			 */
			setActiveKey: (routePath: string) => {
				set({ activeKey: routePath });
			},

			/**
			 * @description Insert a tab at the front.
			 */
			insertBeforeTab: (routePath: string, tabProps: TabStateType) => {
				set((state) => {
					if (routePath.length) {
						const newMap = new Map([[routePath, tabProps]]);
						for (const [key, value] of state.openTabs) {
							newMap.set(key, value);
						}
						return { openTabs: newMap };
					}
					return state;
				});
			},

			/**
			 * @description Add a tab.
			 */
			addTab: (routePath: string, tabProps: TabStateType) => {
				set((state) => {
					if (routePath.length) {
						const newTabs = new Map(state.openTabs);
						/**
						 * 1. If tab already exists, update the historyState property (no deduplication needed).
						 *    ...newTabs.get(routePath) ensures the home page's 'closable' property is not overwritten.
						 * 2. If tab does not exist, add it to the Map.
						 */
						newTabs.set(routePath, { ...newTabs.get(routePath), ...tabProps });
						return { openTabs: newTabs };
					}
					return state;
				});
			},

			/**
			 * @description Remove a tab.
			 */
			removeTab: (routePath: string) => {
				set((state) => {
					const homePath = import.meta.env.VITE_BASE_HOME_PATH;

					// If it is the home page, it is not allowed to be closed.
					if (routePath === homePath) {
						return state;
					}

					const newTabs = new Map(state.openTabs);
					newTabs.delete(routePath);
					let newActiveKey = state.activeKey;

					// Remove the currently active tab, then select the last tab.
					if (routePath === state.activeKey) {
						const tabsArray = Array.from(newTabs.keys());
						newActiveKey = tabsArray.at(-1) || homePath;
					}

					// Ensure that at least the home page tag is retained.
					if (newTabs.size === 0) {
						newTabs.set(homePath, state.openTabs.get(homePath)!);
						newActiveKey = homePath;
					}

					return { openTabs: newTabs, activeKey: newActiveKey };
				});
			},

			/**
			 * @description Close tabs on the right.
			 */
			closeRightTabs: (routePath: string) => {
				set((state) => {
					const newTabs = new Map();
					let found = false;
					let activeKeyFound = false;
					let newActiveKey = state.activeKey;

					// Traverse all current tabs.
					for (const [key, value] of state.openTabs) {
						// If the specified path is found, stop traversing.
						if (found) {
							break;
						}
						// Add the current tab to the new Map.
						newTabs.set(key, value);
						// If the current key equals the specified path, mark as found.
						if (key === routePath) {
							found = true;
						}
						// If the current key equals the currently active tab, mark activeKey as found.
						if (key === state.activeKey) {
							activeKeyFound = true;
						}
					}

					// If the currently active tab is closed, set the new active tab to the specified path.
					if (!activeKeyFound) {
						newActiveKey = routePath;
					}

					// Return the updated state.
					return { openTabs: newTabs, activeKey: newActiveKey };
				});
			},

			/**
			 * @description Close tabs on the left.
			 */
			closeLeftTabs: (routePath: string) => {
				set((state) => {
					const newTabs = new Map();
					const homePath = import.meta.env.VITE_BASE_HOME_PATH;
					let found = false;
					let newActiveKey = state.activeKey;
					let activeKeyOnRight = false;

					// First add the home page tab as it cannot be deleted.
					newTabs.set(homePath, state.openTabs.get(homePath)!);

					// Traverse all current tabs.
					for (const [key, value] of state.openTabs) {
						if (key === homePath)
							continue; // Skip home page as it's already added.

						if (found || key === routePath) {
							newTabs.set(key, value);
							found = true;
						}

						if (key === state.activeKey && found) {
							activeKeyOnRight = true;
						}
					}

					// If the currently active tab on the left is closed, set the new active tab to the specified path.
					if (!activeKeyOnRight) {
						newActiveKey = routePath;
					}

					// Return the updated state.
					return { openTabs: newTabs, activeKey: newActiveKey };
				});
			},

			/**
			 * @description Close other tabs.
			 */
			closeOtherTabs: (routePath: string) => {
				set((state) => {
					const newTabs = new Map();
					const homePath = import.meta.env.VITE_BASE_HOME_PATH;

					// Retain home page tab.
					newTabs.set(homePath, state.openTabs.get(homePath)!);

					// Retain the specified tab.
					if (routePath !== homePath && state.openTabs.has(routePath)) {
						newTabs.set(routePath, state.openTabs.get(routePath)!);
					}

					// Update the active tab.
					let newActiveKey = state.activeKey;
					if (!newTabs.has(state.activeKey)) {
						newActiveKey = routePath;
					}

					return { openTabs: newTabs, activeKey: newActiveKey };
				});
			},

			/**
			 * @description Close all tabs.
			 */
			closeAllTabs: () => {
				set((state) => {
					const newTabs = new Map();
					const homePath = import.meta.env.VITE_BASE_HOME_PATH;
					newTabs.set(homePath, state.openTabs.get(homePath)!);
					return { openTabs: newTabs, activeKey: homePath };
				});
			},

			/**
			 * @description Change tab order.
			 */
			changeTabOrder: (from: number, to: number) => {
				set((state) => {
					// Alternatively, use import { arrayMove } from "@dnd-kit/sortable"; for swapping.
					const newTabs = Array.from(state.openTabs.entries());
					const [movedTab] = newTabs.splice(from, 1); // Destructure to get the moved tab.
					newTabs.splice(to, 0, movedTab); // Insert at the new position.

					const newOpenTabs = new Map(newTabs); // Use Map constructor.
					return { openTabs: newOpenTabs };
				});
			},

			/**
			 * @description Toggle tab maximization status.
			 * @param {boolean} state - Maximization status.
			 */
			toggleMaximize: (state: boolean) => {
				set({ isMaximize: state });
			},

			/**
			 * @description Set the tab title.
			 */
			setTableTitle: (routePath: string, title: React.ReactNode) => {
				set((state) => {
					const newTabs = new Map(state.openTabs);
					const targetTab = newTabs.get(routePath);
					if (targetTab) {
						targetTab.newTabTitle = title;
						newTabs.set(routePath, targetTab);
						return { openTabs: newTabs };
					}
					return state;
				});
			},

			/**
			 * @description Reset the tab title (delete custom titles).
			 */
			resetTableTitle: (routePath: string) => {
				set((state) => {
					const newTabs = new Map(state.openTabs);
					const targetTab = newTabs.get(routePath);
					if (targetTab) {
						delete targetTab.newTabTitle;
						newTabs.set(routePath, targetTab);
						return { openTabs: newTabs };
					}
					return state;
				});
			},

			/**
			 * @description Reset all tab states.
			 */
			resetTabs: () => {
				set(() => {
					return { ...initialState };
				});
			},

		}),
		{
			name: getAppNamespace("tabbar"),
			/**
			 * activeKey does not need to be persisted.
			 *
			 * If the page route is /home and the user manually enters /about in the address bar,
			 * activeKey remains /home, which causes the automatic navigation in
			 * src/layout/layout-tabbar/index.tsx to fail.
			 * @see https://github.com/condorheroblog/react-antd-admin/issues/1
			 */
			partialize: (state) => {
				return Object.fromEntries(
					Object.entries(state).filter(([key]) => !["activeKey"].includes(key)),
				);
			},
			/**
			 * openTabs is a Map; persistent storage requires manual management.
			 * How do I use it with Map and Set
			 * @see https://github.com/pmndrs/zustand/blob/v5.0.1/docs/integrations/persisting-store-data.md#how-do-i-use-it-with-map-and-set
			 */
			storage: {
				getItem: (name) => {
					const str = sessionStorage.getItem(name);
					// Whether persistent storage is enabled; if not, return null on initial entry.
					const isPersist = usePreferencesStore.getState().tabbarPersist;
					if (!str || !isPersist)
						return null;
					const existingValue = JSON.parse(str);
					return {
						...existingValue,
						state: {
							...existingValue.state,
							openTabs: new Map(existingValue.state.openTabs),
						},
					};
				},
				setItem: (name, newValue) => {
					// functions cannot be JSON encoded
					const str = JSON.stringify({
						...newValue,
						state: {
							...newValue.state,
							openTabs: Array.from(newValue.state.openTabs.entries()),
						},
					});
					sessionStorage.setItem(name, str);
				},
				removeItem: name => sessionStorage.removeItem(name),
			},
		},
	),

);
