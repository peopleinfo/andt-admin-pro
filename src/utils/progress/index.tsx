import NProgress from "nprogress";
import "nprogress/nprogress.css";

NProgress.configure({
	// Animation easing.
	easing: "ease",
	// Animation speed for the progress bar.
	speed: 500,
	// Show the loading spinner icon.
	showSpinner: false,
	// Auto-increment interval.
	trickleSpeed: 200,
	// Minimum percentage on init.
	minimum: 0.3,
});

export { NProgress };
