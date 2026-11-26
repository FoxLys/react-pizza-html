// 1. Бібліотеки
import React from 'react';
import qs from 'qs';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

// 2. Redux
import {
	selectorFilters,
	setCategoryId,
	setCurrentPage,
	setFilters,
} from '../redux/slices/filterSlice';
import { fetchPizzas, selectorPizzaData } from '../redux/slices/pizzaSlice';
import type { AppDispatch } from '../redux/store';

// 3. Компоненти
import Categories from '../components/Categories';
import Pagination from '../components/Pagination';
import PizzaBlock from '../components/PizzaBlock';
import Skeleton from '../components/PizzaBlock/Skeleton';
import Sort, { sortList } from '../components/Sort';


export const Home: React.FC = () => {
	const navigate = useNavigate();
	const dispatch = useDispatch<AppDispatch>();
	const isSearch = React.useRef(false);
	const isMounted = React.useRef(false);

	// сортування в URL і в головній сторінці
	const { categoryId, sort, currentPage, searchValue } =
		useSelector(selectorFilters);

	// відповідає за Api
	const { items, status } = useSelector(selectorPizzaData);

	const getPizzas = async () => {
		const category = categoryId > 0 ? `category=${categoryId}` : ``;
		const search = searchValue ? `search=${searchValue}` : '';

		dispatch(
			fetchPizzas({
				currentPage,
				sort,
				category,
				search,
			}),
		);

		window.scroll(0, 0);
	};

	const onChangeCategory = (idx: number) => {
		dispatch(setCategoryId(idx));
	};
	const onChangePage = (page: number) => {
		dispatch(setCurrentPage(page));
	};

	const skeletons = [...new Array(6)].map((_, index) => (
		<Skeleton key={index} />
	));

	const pizzas = (Array.isArray(items) ? items : [])
		.filter(obj => {
			if (!searchValue) return true;
			return obj.title.toLowerCase().includes(searchValue.toLowerCase());
		})
		.map(obj => <PizzaBlock key={obj.id} {...obj} />);

	// <------------------- useEFFECT -------------------->

	// якшо змінили параметри і був перший рендер
	React.useEffect(() => {
		if (isMounted.current) {
			const queryString = qs.stringify({
				sortProperty: sort.sortProperty,
				order: sort.order,
				categoryId,
				currentPage,
			});
			navigate(`?${queryString}`);
		}
		isMounted.current = true;
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [categoryId, sort.sortProperty, sort.order, currentPage]);

	//1Якщо був перший рендер перевіряємо параметир і зберігаємо в Redux 2 парсинг url-значень в URL bar приклад "'?sortProperty=rating&categoryId=0&currentPage=1'"ф за допомогою redux
	React.useEffect(() => {
		if (window.location.search) {
			const params = qs.parse(window.location.search.substring(1));

			const sort = sortList.find(
				obj =>
					obj.sortProperty === params.sortProperty &&
					obj.order === params.order,
			);

			dispatch(
				setFilters({
					...params,
					sort: sort ?? sortList[0],
				}),
			);

			isSearch.current = true;
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	// якщо був перший рендер, то запрошуємо піци  підключення до mock API сервера і передавання адреси в URL bar
	React.useEffect(() => {
		window.scrollTo(0, 0);
		getPizzas();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [categoryId, sort, searchValue, currentPage]);

	return (
		<div className='container'>
			<div className='content__top'>
				<Categories value={categoryId} onChangeCategory={onChangeCategory} />
				<Sort />
			</div>
			<h2 className='content__title'>Все пиццы</h2>
			<Pagination currentPage={currentPage} onChangePage={onChangePage} />
			{status === 'error' ? (
				<div className='content__error-info'>
					<h2>
						Произошла Ошибка <span>😕</span>
					</h2>
					<p>К сожалению не удалось получить піци.</p>
				</div>
			) : (
				<div className='content__items'>
					{status === 'loading' ? skeletons : pizzas}
				</div>
			)}
			<Pagination currentPage={currentPage} onChangePage={onChangePage} />
		</div>
	);
};

export default Home;
