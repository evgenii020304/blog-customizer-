import React, { useState } from 'react';
import clsx from 'clsx';

import { Text } from 'src/ui/text';
import { Select } from 'src/ui/select';
import { RadioGroup } from 'src/ui/radio-group';
import { Separator } from 'src/ui/separator';
import { Button } from 'src/ui/button';

import { ArrowButton } from 'src/ui/arrow-button';
import { OnClick } from 'src/ui/arrow-button/ArrowButton';
import {
	backgroundColors,
	contentWidthArr,
	defaultArticleState,
	fontColors,
	fontFamilyOptions,
	fontSizeOptions,
} from 'src/constants/articleProps';
import { defaultOptions } from 'src/index';

import styles from './ArticleParamsForm.module.scss';

interface ArticleParamsFormProps {
	toggleOpenForm: OnClick;
	openForm: boolean;
	setPageParams: React.Dispatch<React.SetStateAction<defaultOptions>>;
}

export const ArticleParamsForm = ({
	toggleOpenForm,
	openForm,
	setPageParams,
}: ArticleParamsFormProps) => {
	const [formParams, setFormParams] =
		useState<defaultOptions>(defaultArticleState);

	function setDefaultOptions() {
		setFormParams(defaultArticleState);
		setPageParams(defaultArticleState);
	}

	function submitForm(e: React.SyntheticEvent) {
		e.preventDefault();
		setPageParams(formParams);
	}

	return (
		<>
			<ArrowButton isOpen={openForm} onClick={toggleOpenForm} />
			<aside
				className={clsx(styles.container, {
					[styles.container_open]: openForm,
				})}>
				<form
					className={styles.form}
					onSubmit={submitForm}
					onReset={setDefaultOptions}>
					<Text as='h1' size={31} weight={800} uppercase dynamicLite>
						Задайте параметры
					</Text>

					<Select
						title='шрифт'
						selected={formParams.fontFamilyOption}
						options={fontFamilyOptions}
						onChange={(selected) =>
							setFormParams((state) => ({
								...state,
								fontFamilyOption: selected,
							}))
						}
					/>

					<RadioGroup
						title='размер шрифта'
						name='font-size'
						options={fontSizeOptions}
						selected={formParams.fontSizeOption}
						onChange={(selected) =>
							setFormParams((state) => ({
								...state,
								fontSizeOption: selected,
							}))
						}
					/>

					<Select
						title='цвет шрифта'
						selected={formParams.fontColor}
						options={fontColors}
						onChange={(selected) =>
							setFormParams((state) => ({
								...state,
								fontColor: selected,
							}))
						}
					/>

					<Separator />

					<Select
						title='цвет фона'
						selected={formParams.backgroundColor}
						options={backgroundColors}
						onChange={(selected) =>
							setFormParams((state) => ({
								...state,
								backgroundColor: selected,
							}))
						}
					/>

					<Select
						title='ширина контента'
						selected={formParams.contentWidth}
						options={contentWidthArr}
						onChange={(selected) =>
							setFormParams((state) => ({
								...state,
								contentWidth: selected,
							}))
						}
					/>

					<div className={styles.bottomContainer}>
						<Button
							title='Сбросить'
							htmlType='reset'
							type='clear'
							onClick={setDefaultOptions}
						/>
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
