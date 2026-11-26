import style from './Search.module.scss';
import {
	selectorFilters,
	setSearchValue,
} from '../../redux/slices/filterSlice';
import debounce from 'lodash.debounce';
import React from 'react';

import { useDispatch, useSelector } from 'react-redux';

export const Search = () => {
	const [value, setValue] = React.useState('');
	const dispatch = useDispatch();
	const searchValue = useSelector(selectorFilters);
	const inputRef = React.useRef<HTMLInputElement>(null);

	const onClickClearInput = (e: React.MouseEvent<HTMLButtonElement>) => {
		e.preventDefault();
		updateSearchValue.cancel();
		dispatch(setSearchValue(''));
		setValue('');
		inputRef.current?.focus();
	};

	const updateSearchValue = React.useMemo(
		() =>
			debounce((str: string) => {
				dispatch(setSearchValue(str));
			}, 150),
		[dispatch],
	);

	React.useEffect(() => () => updateSearchValue.cancel(), [updateSearchValue]);

	const onChangeInput = (event: React.ChangeEvent<HTMLInputElement>) => {
		setValue(event.target.value);
		updateSearchValue(event.target.value);
	};

	return (
		<div className={style.root}>
			<svg
				className={style.icon}
				enableBackground='new 0 0 53 53'
				id='EditableLine'
				version='1.1'
				viewBox='0 0 32 32'
				xmlns='http://www.w3.org/2000/svg'
			>
				<circle
					cx='14'
					cy='14'
					fill='none'
					id='XMLID_42_'
					r='9'
					stroke='#000000'
					strokeLinecap='round'
					strokeLinejoin='round'
					strokeMiterlimit='10'
					strokeWidth='2'
				></circle>
				<line
					fill='none'
					id='XMLID_44_'
					stroke='#000000'
					strokeLinecap='round'
					strokeLinejoin='round'
					strokeMiterlimit='10'
					strokeWidth='2'
					x1='27'
					x2='20.366'
					y1='27'
					y2='20.366'
				></line>
			</svg>
			<input
				ref={inputRef}
				value={value}
				onChange={onChangeInput}
				className={style.input}
				placeholder='Поиск pizza...'
			/>
			{searchValue && (
				<button
					type='button'
					onMouseDown={onClickClearInput}
					className={style.clearIcon}
					aria-label='clear Search'
				>
					<svg
						viewBox='0 0 20 20'
						fill='none'
						xmlns='http://www.w3.org/2000/svg'
						aria-hidden='true'
					>
						<path
							d='M5 5L19 19M19 5L5 19'
							stroke='currentColor'
							strokeWidth='2.5'
							strokeLinecap='round'
						/>
					</svg>
				</button>
			)}
		</div>
	);
};

export default Search;
