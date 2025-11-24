import FieldLayout from './FieldLayout';
import { useDispatch } from 'react-redux';
import styles from './Field.module.css';

const Field = () => {
	const dispatch = useDispatch();

	const handleCellClick = (index) => {
		dispatch({ type: 'CLICK_CELL', index });
	};

	return (
		<div className={styles.field}>
			<FieldLayout onCellClick={handleCellClick} />
		</div>
	);
};

export default Field;
