import React from 'react';

type CategoriesProps = {
	value: number;
	onChangeCategory: (idx: number) => void;
};
const categoriesPizza = [
	'Все',
	'Мясные',
	'Вегетарианская',
	'Гриль',
	'Острые',
	'Закрытые',
];

const Categories: React.FC<CategoriesProps> = ({ value, onChangeCategory }) => {
	return (
		<div className='categories'>
			<ul>
				{categoriesPizza.map((categoryName, i) => (
					<li
						key={i}
						onClick={() => onChangeCategory(i)}
						className={value === i ? 'active' : ''}
					>
						{categoryName}
					</li>
				))}
			</ul>
		</div>
	);
};
export default Categories;
