import ClassNames from "classnames";
import { useEffect, useSyncExternalStore } from "react";
import styles from "./styles.module.scss";

const themeStorageKey = "theme";
const themeChangeEvent = "site-theme-change";

const getThemeSnapshot = () => document.documentElement.dataset.theme || "system";
const getServerThemeSnapshot = () => "system";

const subscribeToTheme = (callback) => {
    window.addEventListener(themeChangeEvent, callback);
    return () => window.removeEventListener(themeChangeEvent, callback);
};

const applyTheme = (theme) => {
    if (theme === "system") {
        delete document.documentElement.dataset.theme;
        localStorage.removeItem(themeStorageKey);
    } else {
        document.documentElement.dataset.theme = theme;
        localStorage.setItem(themeStorageKey, theme);
    }

    window.dispatchEvent(new Event(themeChangeEvent));
};

export default function ThemeToggle() {
    const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot);

    useEffect(() => {
        const savedTheme = localStorage.getItem(themeStorageKey);
        if (savedTheme === "light" || savedTheme === "dark") {
            applyTheme(savedTheme);
        }
    }, []);

    return (
        <div
            className={styles.ThemeToggle}
            aria-label={`Theme: ${theme}. Click to switch theme.`}
            title="Switch between system, light, and dark themes"
        >
            <button
                type="button"
                className={ClassNames({ [styles.Active]: theme === "light" })}
                onClick={() => applyTheme("light")}
            >
                ☀️
            </button>
            <button
                type="button"
                className={ClassNames({ [styles.Active]: theme === "dark" })}
                onClick={() => applyTheme("dark")}
            >
                🌙
            </button>
            <button
                type="button"
                className={ClassNames({ [styles.Active]: theme === "system" })}
                onClick={() => applyTheme("system")}
            >
                🖥️
            </button>
        </div>
    );
}
