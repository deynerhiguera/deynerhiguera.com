export const themeStorageKey = "theme";

/** Applies a saved theme choice. Without one, the system preference wins. */
export const themeInitScript = `try{var t=localStorage.getItem("${themeStorageKey}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;
