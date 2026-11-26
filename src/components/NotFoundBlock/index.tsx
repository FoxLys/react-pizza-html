import React from 'react';
import styles from './NotFoundBlock.module.scss';

const NotFoundBlock: React.FC = () => {
	return (
		<div className={styles.root}>
			<span>😢</span>
			<h1>Ничего не найдено</h1>
			<p className={styles.description}>We VERY sorry, WebSite dint found</p>
		</div>
	);
};

export default NotFoundBlock;
