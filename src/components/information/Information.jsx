import { useSelector } from 'react-redux';
import InformationLayout from './information-layout/InformationLayout';
import { selectDraw, selectedPlayer, selectIsGameEnded } from '../../selectors';

const Information = () => {
	const isDraw = useSelector(selectDraw);
	const currentPlayer = useSelector(selectedPlayer);
	const isGameEnded = useSelector(selectIsGameEnded);

	let gameStatus;

	if (isDraw) {
		gameStatus = 'Ничья';
	} else if (isGameEnded) {
		gameStatus = `Победа: ${currentPlayer}`;
	} else {
		gameStatus = `Ходит: ${currentPlayer} `;
	}

	return (
		<div>
			<InformationLayout status={gameStatus} />
		</div>
	);
};

export default Information;
