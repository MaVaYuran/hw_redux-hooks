// import { useEffect, useState } from 'react';
import { selectedField } from '../../selectors';
import { useSelector } from 'react-redux';
import styles from './FieldLayout.module.css';

const FieldLayout = ({ onCellClick }) => {
	const field = useSelector(selectedField);

	return (
		<div className={styles.cells}>
			{field &&
				field.map((cell, index) => (
					<button
						className={`${styles.cell} ${cell === '0' ? styles.cell0 : ''}`}
						key={index}
						onClick={() => onCellClick(index)}
					>
						{cell}
					</button>
				))}
		</div>
	);
};

export default FieldLayout;
