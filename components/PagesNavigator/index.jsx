import ClassNames from "classnames";
import { useEffect, useSyncExternalStore } from "react";
import styles from "./styles.module.scss";
import Link from "next/link";

const themeModes = ["system", "light", "dark"];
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

export default function PagesNavigator({
    className,
    rows,
    ...props
}) {
    const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot);

    useEffect(() => {
        const savedTheme = localStorage.getItem(themeStorageKey);
        if (savedTheme === "light" || savedTheme === "dark") {
            applyTheme(savedTheme);
        }
    }, []);

    return (
        <div
            className={ClassNames(styles.PagesNavigator, className)}
            {...props}
        >
            {rows?.map((row, i) => (
                <div key={i} className={styles.Row}>
                    {row.map(({ name, url, external, target, rel, ...props }) => {
                        const Component = external ? "a" : Link;
                        return (
                            <span key={name} className={className}>
                                <Component
                                    href={url}
                                    title={name}
                                    target={target}
                                    rel={rel}
                                    {...props}
                                >
                                    <span>
                                        {name}
                                    </span>
                                </Component>
                            </span>
                        );
                    })}
                </div>
            ))}
            <div
                className={styles.ThemeToggle}
                aria-label={`Theme: ${theme}. Click to switch theme.`}
                title="Switch between system, light, and dark themes"
            >
                <button
                    type="button"
                    className={ClassNames({ [styles.Active]: theme === 'light' })}
                    onClick={() => applyTheme('light')}
                >
                    ☀️
                </button>
                <button
                    type="button"
                    className={ClassNames({ [styles.Active]: theme === 'dark' })}
                    onClick={() => applyTheme('dark')}
                >
                    🌙
                </button>
                <button
                    type="button"
                    className={ClassNames({ [styles.Active]: theme === 'system' })}
                    onClick={() => applyTheme('system')}
                >
                    🖥️
                </button>
            </div>
        </div>
    );
}