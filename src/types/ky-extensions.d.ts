import "ky";

/**
 * @description Extend `ky`'s `Options` type.
 * Use `ignoreLoading` to set whether to ignore the loading animation.
 */
declare module "ky" {
	interface Options {
		/**
		 * @description Set to ignore global loading animation.
		 */
		ignoreLoading?: boolean
	}
	interface NormalizedOptions {
		/**
		 * @description Set to ignore global loading animation.
		 */
		ignoreLoading?: boolean
	}
}
