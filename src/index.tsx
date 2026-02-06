import { createRoot } from 'react-dom/client';
import { StrictMode, CSSProperties, useState } from 'react';
import clsx from 'clsx';

import { Article } from './components/article';
import { ArticleParamsForm } from './components/article-params-form';
import { defaultArticleState, OptionType } from './constants/articleProps';

import './styles/index.scss';
import styles from './styles/index.module.scss';

const domNode = document.getElementById('root') as HTMLDivElement;
const root = createRoot(domNode);

export interface defaultOptions {
	fontFamilyOption: OptionType;
	fontSizeOption: OptionType;
	fontColor: OptionType;
	contentWidth: OptionType;
	backgroundColor: OptionType;
}

const App = () => {
	const [isOpen, setIsOpen] = useState<boolean>(false);
	const [pageState, setPageState] =
		useState<defaultOptions>(defaultArticleState);

	const handleToggleForm = () => {
		setIsOpen(!isOpen);
	};

	const handleCloseForm = () => {
		setIsOpen(false);
	};

	return (
		<main
			className={clsx(styles.main)}
			style={
				{
					'--font-family': pageState.fontFamilyOption.value,
					'--font-size': pageState.fontSizeOption.value,
					'--font-color': pageState.fontColor.value,
					'--container-width': pageState.contentWidth.value,
					'--bg-color': pageState.backgroundColor.value,
				} as CSSProperties
			}>
			<ArticleParamsForm
				openForm={isOpen}
				toggleOpenForm={handleToggleForm}
				setPageParams={setPageState}
			/>
			<Article closeForm={handleCloseForm} />
		</main>
	);
};

root.render(
	<StrictMode>
		<App />
	</StrictMode>
);
