// import { useState, useEffect } from 'react';
import { selectIsGameEnded } from './selectors';
import { useSelector } from 'react-redux';
import styles from './App.module.css';

const GameLayout = ({ children, onReset }) => {
	const isGameEnded = useSelector(selectIsGameEnded);

	// useEffect(() => {
	// 	const unsubscribe = store.subscribe(() => {
	// 		setIsGameEnded(store.getState().isGameEnded);
	// 	});
	// 	return unsubscribe;
	// }, []);

	return (
		<div className={styles.wrapper}>
			{children}
			{isGameEnded && (
				<button type="button" className={styles.reset} onClick={onReset}>
					Начать заново
				</button>
			)}
		</div>
	);
};

export default GameLayout;
