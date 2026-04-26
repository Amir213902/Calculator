import React, { FunctionComponent } from "react";
import style from "./styles/Button.module.css";
interface IButton {
    element: React.ReactNode,
    className: string,
    clickFn: () => void,
    variant: 'first' | 'second' | 'thired' | 'fourth' | 'fifth',
    theme: 'light' | 'dark',
}

const Button: FunctionComponent<IButton> = ({element, className, clickFn, variant, theme}) => {
    return (
        <button className={`${style.button} ${className} ${style[variant]}`} data-theme={theme} onClick={clickFn}>
            {element}
        </button>
    );
};

export default Button;