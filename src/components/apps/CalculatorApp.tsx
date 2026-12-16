import { useState } from 'react';

export default function CalculatorApp() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<string | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputDigit = (digit: string) => {
    if (waitingForOperand) {
      setDisplay(digit);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? digit : display + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
      return;
    }
    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperator(null);
    setWaitingForOperand(false);
  };

  const performOperation = (nextOperator: string) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(display);
    } else if (operator) {
      const prevValue = parseFloat(previousValue);
      let result: number;

      switch (operator) {
        case '+': result = prevValue + inputValue; break;
        case '-': result = prevValue - inputValue; break;
        case '×': result = prevValue * inputValue; break;
        case '÷': result = inputValue !== 0 ? prevValue / inputValue : 0; break;
        default: result = inputValue;
      }

      const resultStr = String(parseFloat(result.toFixed(10)));
      setDisplay(resultStr);
      setPreviousValue(resultStr);
    }

    setWaitingForOperand(true);
    setOperator(nextOperator);
  };

  const calculate = () => {
    if (operator && previousValue !== null) {
      performOperation('=');
      setOperator(null);
      setPreviousValue(null);
      setWaitingForOperand(true);
    }
  };

  const toggleSign = () => {
    setDisplay(String(-parseFloat(display)));
  };

  const percentage = () => {
    setDisplay(String(parseFloat(display) / 100));
  };

  const buttons = [
    { label: 'C', action: clear, className: 'bg-gray-600/50 text-white' },
    { label: '±', action: toggleSign, className: 'bg-gray-600/50 text-white' },
    { label: '%', action: percentage, className: 'bg-gray-600/50 text-white' },
    { label: '÷', action: () => performOperation('÷'), className: 'bg-orange-500 text-white' },
    { label: '7', action: () => inputDigit('7'), className: 'bg-gray-700/50 text-white' },
    { label: '8', action: () => inputDigit('8'), className: 'bg-gray-700/50 text-white' },
    { label: '9', action: () => inputDigit('9'), className: 'bg-gray-700/50 text-white' },
    { label: '×', action: () => performOperation('×'), className: 'bg-orange-500 text-white' },
    { label: '4', action: () => inputDigit('4'), className: 'bg-gray-700/50 text-white' },
    { label: '5', action: () => inputDigit('5'), className: 'bg-gray-700/50 text-white' },
    { label: '6', action: () => inputDigit('6'), className: 'bg-gray-700/50 text-white' },
    { label: '-', action: () => performOperation('-'), className: 'bg-orange-500 text-white' },
    { label: '1', action: () => inputDigit('1'), className: 'bg-gray-700/50 text-white' },
    { label: '2', action: () => inputDigit('2'), className: 'bg-gray-700/50 text-white' },
    { label: '3', action: () => inputDigit('3'), className: 'bg-gray-700/50 text-white' },
    { label: '+', action: () => performOperation('+'), className: 'bg-orange-500 text-white' },
    { label: '0', action: () => inputDigit('0'), className: 'bg-gray-700/50 text-white col-span-2' },
    { label: '.', action: inputDecimal, className: 'bg-gray-700/50 text-white' },
    { label: '=', action: calculate, className: 'bg-orange-500 text-white' },
  ];

  return (
    <div className="h-full flex flex-col bg-gray-900 p-4">
      {/* Display */}
      <div className="mb-4 p-4 rounded-lg bg-gray-800/50">
        {previousValue && operator && (
          <div className="text-white/40 text-sm text-right mb-1">
            {previousValue} {operator}
          </div>
        )}
        <div className="text-white text-3xl font-light text-right truncate">
          {display}
        </div>
      </div>

      {/* Buttons */}
      <div className="grid grid-cols-4 gap-2 flex-1">
        {buttons.map((btn, i) => (
          <button
            key={i}
            onClick={btn.action}
            className={`${btn.className} rounded-lg text-lg font-medium hover:brightness-125 active:brightness-90 transition-all flex items-center justify-center`}
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
}
