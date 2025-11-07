import { useState } from 'react'
import styles from './App.module.css'
import './App.css'

export const App = () => {
	const [operand1, setOperand1] = useState('');
	const [operator, setOperator] = useState('');
	const [operand2, setOperand2] = useState('');
	const [isResult, setIsResult] = useState(false);

	const NUMS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

	const clear = () => {
		setOperand1('');
		setOperator('');
		setOperand2('');
		setIsResult(false);
	}

	const operation = (operator) => {
		setOperator(operator);
	}

	const numberClick = (number) => {
		setIsResult(false);
		operator ? setOperand2(prev => prev + number) : setOperand1(prev => prev + number);
	}

	let display = operand1 + operator + operand2 || '0';

	const equal = () => {
		const num1 = Number(operand1);
		const num2 = Number(operand2);
		let result;
		if (operator === '+') {
			result = num1 + num2;
		} else if (operator === '-') {
			result = num1 - num2;
		}
		setIsResult(true);
		setOperand1(result);
		setOperator('');
		setOperand2('');
	}

	return (
		<div className={styles.calculator}>
			<div className={styles['calculator-header']}>
				<h1 className={styles['calculator-title']}>Калькулятор</h1>
			</div>

			<div className={styles['calculator-body']}>
				{/* Дисплей */}
				<div className={styles.display + ' ' + (isResult ? styles.result : '')}>{display}</div>

				{/* Клавиатура */}
				<div className={styles.keypad}>
					{/* Первый ряд - операторы */}
					<div className={styles.row}>
						<button className={`${styles.button} ${styles.operator} ${styles.clear}`} onClick={clear}>
							C
						</button>
						<button className={`${styles.button} ${styles.operator}`} onClick={() => operation('+')}>
							+
						</button>
						<button className={`${styles.button} ${styles.operator}`} onClick={() => operation('-')}>
							-
						</button>
					</div>

					{/* Цифры от 0 до 9 в сетке */}
					<div className={styles['numbers-section']}>
						<div className={styles['numbers-grid']}>
							{NUMS.map(number => (
								<button key={number} className={`${styles.button} ${styles.number}`} onClick={() => numberClick(number)}>
									{number}
								</button>
							))}
						</div>

						<div className={styles['equals-column']}>
							<button className={`${styles.button} ${styles.equals}`} onClick={equal}>
								=
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default App;
