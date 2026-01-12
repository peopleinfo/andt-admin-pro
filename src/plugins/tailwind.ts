import { getColorPalettes } from "#src/styles/theme/antd/css-variables";

import plugin from "tailwindcss/plugin";

/**
 * How to use custom plugin in tailwindcss
 * @see https://github.com/tailwindlabs/tailwindcss/discussions/13292#discussioncomment-14256365
 */
export default plugin.withOptions(() => {
	return () => { };
}, () => {
	return {
		theme: {
			/**
			 * @see https://tailwindcss.com/docs/customizing-colors#using-css-variables
			 */
			colors: {
				/**
				 * Use Ant Design's color system instead of Tailwind's default colors.
				 * For light/dark mode, non-base palettes auto-adapt to the theme and need no extra config
				 * (for example: bg-colorBorderSecondary). Base palettes (e.g. bg-cyan-100) still need
				 * manual dark-mode styling.
				 * @see https://ant.design/docs/spec/colors
				 */
				...getColorPalettes,
			},
		},
	};
});
