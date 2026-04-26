import './App.css'
import Button from './components/UI/Button.ui'
import Display from './components/UI/Display.ui'
import style from './components/Buttons.module.css'
import { deleteAllIcon, MoonIcon, SunIcon } from './assets/Icons'
import { useEffect, useState } from 'react'

const MAX_LENGTH = 50;
const OPERATORS = ['+', '-', '*', '/'];

function App() {
  const [result, setResult] = useState(0);
  const [mathCase, setMathCase] = useState('');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const stored = window.localStorage.getItem('theme');
    return stored === 'dark' ? 'dark' : 'light';
  });

  useEffect(() => {
    if (!window.localStorage.getItem('theme')) { 
      window.localStorage.setItem('theme', 'light') 
    }
  }, [])

  // Поддержка клавиатуры
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (/\d/.test(e.key)) {
        addNumber(e.key);
      } else if (OPERATORS.includes(e.key)) {
        addSymbol(e.key);
      } else if (e.key === '.') {
        addSymbol('.');
      } else if (e.key === 'Enter' || e.key === '=') {
        calculateResult();
      } else if (e.key === 'Backspace') {
        setMathCase(prev => prev.slice(0, -1));
      } else if (e.key === 'Escape') {
        setMathCase('');
        setResult(0);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [mathCase]);

  const addNumber = (num: string) => {
    if (mathCase.length < MAX_LENGTH) {
      setMathCase(prev => `${prev}${num}`);
    }
  }

  const addSymbol = (symbol: string) => {
    if (mathCase.length === 0 && OPERATORS.includes(symbol)) return;

    const lastChar = mathCase.slice(-1);
    const isOperator = OPERATORS.includes(symbol);
    const lastIsOperator = OPERATORS.includes(lastChar);

    if (lastIsOperator && isOperator) {
      setMathCase(prev => `${prev.slice(0, -1)}${symbol}`);
      return;
    }

    if (symbol === '.' && lastChar === '.') return;

    if (symbol === '.' && (mathCase.length === 0 || lastIsOperator)) {
      if (mathCase.length < MAX_LENGTH) {
        setMathCase(prev => `${prev}0.`);
      }
      return;
    }

    if (symbol === '.') {
      const lastOperatorIndex = Math.max(
        mathCase.lastIndexOf('+'),
        mathCase.lastIndexOf('-'),
        mathCase.lastIndexOf('*'),
        mathCase.lastIndexOf('/')
      );
      const currentNumber = mathCase.slice(lastOperatorIndex + 1);
      if (currentNumber.indexOf('.') !== -1) return;
    }

    if (mathCase.length < MAX_LENGTH) {
      setMathCase(prev => `${prev}${symbol}`);
    }
  }

  const calculateResult = () => {
    if (!mathCase) return;
    
    try {
      const lastChar = mathCase.slice(-1);
      const validExpression = OPERATORS.includes(lastChar) ? mathCase.slice(0, -1) : mathCase;
      
      const calculated = Function('"use strict"; return (' + validExpression + ')')();
      
      if (isFinite(calculated)) {
        setResult(calculated);
        setMathCase(calculated.toString());
      } else {
        setMathCase('Ошибка');
        setResult(0);
      }
    } catch {
      setMathCase('Ошибка');
      setResult(0);
    }
  }

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    window.localStorage.setItem('theme', newTheme);
  }

  const clear = () => {
    setMathCase('');
    setResult(0);
  }

  // Конфигурация кнопок
  const buttons = [
    { element: 'Ac', className: 'div1', variant: 'fourth', clickFn: clear },
    { element: deleteAllIcon(), className: 'div2', variant: 'fourth', clickFn: () => setMathCase(prev => prev.slice(0, -1)) },
    { element: '/', className: 'div3', variant: 'thired', clickFn: () => addSymbol('/') },
    { element: '*', className: 'div4', variant: 'thired', clickFn: () => addSymbol('*') },

    { element: '7', className: 'div5', variant: 'first', clickFn: () => addNumber('7') },
    { element: '8', className: 'div6', variant: 'first', clickFn: () => addNumber('8') },
    { element: '9', className: 'div7', variant: 'first', clickFn: () => addNumber('9') },
    { element: '-', className: 'div8', variant: 'thired', clickFn: () => addSymbol('-') },

    { element: '4', className: 'div9', variant: 'first', clickFn: () => addNumber('4') },
    { element: '5', className: 'div10', variant: 'first', clickFn: () => addNumber('5') },
    { element: '6', className: 'div11', variant: 'first', clickFn: () => addNumber('6') },
    { element: '+', className: 'div12', variant: 'thired', clickFn: () => addSymbol('+') },

    { element: '1', className: 'div13', variant: 'first', clickFn: () => addNumber('1') },
    { element: '2', className: 'div14', variant: 'first', clickFn: () => addNumber('2') },
    { element: '3', className: 'div15', variant: 'first', clickFn: () => addNumber('3') },
    { element: '=', className: 'div16', variant: 'second', clickFn: calculateResult },

    { element: '0', className: 'div17', variant: 'first', clickFn: () => addNumber('0') },
    { element: '.', className: 'div18', variant: 'first', clickFn: () => addSymbol('.') },
  ] as const;

  return (
    <>
      <div className={style.theme} onClick={toggleTheme}
        style={{
          color: theme === 'light' ? '#000' : "#fff"
        }}
        >
        {
        theme === 'light' ? (
        <SunIcon />
        ):(
        <MoonIcon />
        )
      }
      </div>
      <div className={style.calculator_container} data-theme={theme}>
        <Display result={result} mathCase={mathCase} theme={theme} />
        <section className={style.calculator_buttons_grids} >
          {buttons.map((btn, idx) => (
            <Button 
              key={idx}
              element={btn.element} 
              className={btn.className} 
              variant={btn.variant} 
              theme={theme} 
              clickFn={btn.clickFn}
            />
          ))}
        </section>
      </div>
    </>
  )
}

export default App
