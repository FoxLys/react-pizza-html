import ReactPaginate from 'react-paginate';

import styles from './Pagination.module.scss';
import React from 'react';

type PaginationProps = {
	currentPage: number;
	onChangePage: (page: number) => void;
};

const Pagination: React.FC<PaginationProps> = ({
	currentPage,
	onChangePage,
}) => {
	return (
		<div>
			<ReactPaginate
				className={styles.root}
				breakLabel='...'
				nextLabel='>'
				previousLabel='<'
				forcePage={currentPage - 1}
				onPageChange={event => onChangePage(event.selected + 1)}
				pageRangeDisplayed={4}
				pageCount={3}
				renderOnZeroPageCount={null}
			/>
		</div>
	);
};
export default Pagination;
