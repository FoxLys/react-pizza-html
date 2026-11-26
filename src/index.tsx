import ReactDOM from 'react-dom/client';
import App from './App';

import { store } from './redux/store';

import { BrowserRouter } from 'react-router-dom';

import { Provider } from 'react-redux';

const root = ReactDOM.createRoot(
	document.getElementById('root') as HTMLElement,
);
root.render(
	<BrowserRouter>
		{/* Знає URL */}
		<Provider store={store}>
			{/* «знаю Redux-стан» */}
			<App />
			{/* усередині доступне і те, і інше */}
		</Provider>
	</BrowserRouter>,
);
