import ClassNames from "classnames";
import Image from "next/image";
import { useState } from "react";

import styles from "./styles.module.scss";

export default function Button({
    containerProps: {
        className,
        onClick,
        onAnimationEnd,
        ...containerProps
    } = {},
    icon,
    children,
    disabled,
    ...props
}) {
  const [disabledClicked, setDisabledClicked] = useState(false);

  return (
    <div
        className={ClassNames(
            styles.Button,
            className,
            disabled && styles.Disabled,
            disabledClicked && styles.DisabledClicked
        )}
        {...containerProps}
        onClick={(event) => {
            onClick?.(event);
            if (disabled) {
                setDisabledClicked(true);
            }
        }}
        onAnimationEnd={(event) => {
            onAnimationEnd?.(event);
            if (event.target === event.currentTarget) {
                setDisabledClicked(false);
            }
        }}
    >
        <a
            target="_blank"
            rel="noopener noreferrer"
            {...props}
        >
            {icon && (
                <div className={styles.Icon}>
                    <Image
                        src={icon}
                        alt=""
                        fill
                    />
                </div>
            )}
            <div className={styles.Text}>
                {children}
            </div>
        </a>
    </div>
  );
}