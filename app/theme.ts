// Shared by the server layout and the client ThemeToggle, so it must not be "use client".

export const THEME_STORAGE_KEY = "theme";

/**
 * Runs in <head> before the page paints: uses the saved choice if there is one,
 * otherwise the visitor's system setting. Keeps the page from flashing the wrong theme.
 */
export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
