import { FunctionComponent } from 'react';
import style from './styles/Display.module.css';

interface IDisplay {
    result: number,
    mathCase: string,
    theme: 'light' | 'dark',
}

const Display: FunctionComponent<IDisplay> = ({ result, mathCase, theme }) => {
    const symbols = ['+', '-', '*', '/'];
    const formattedResult = result.toLocaleString();

    return (
        <div className={style.display} data-theme={theme}>
            <div className={style.display_case}>
                {
                    mathCase.toString().split('').map((char, index) => {
                        if (symbols.indexOf(char) !== -1) {
                            return <span key={index}>{char}</span>;
                        }
                        return (char)
                    })
                }
            </div>
            <div className={style.display_result}>
                {formattedResult === '0' ? '0' : `=${formattedResult}`} 
            </div>
        </div>
    );
};

export default Display;