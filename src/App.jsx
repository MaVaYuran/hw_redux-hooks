import GameLayout from './GameLayout';
import Field from './components/field/Field';
import Information from './components/information/Information';
import { useDispatch } from 'react-redux';
import styles from './App.module.css';

export const App = () => {
	const dispatch = useDispatch();

	const handleResetGame = () => {
		dispatch({ type: 'SET_NEW_GAME' });
	};

	return (
		<div className={styles.app}>
			<GameLayout onReset={handleResetGame}>
				<Information />
				<Field />
			</GameLayout>
		</div>
	);
};
