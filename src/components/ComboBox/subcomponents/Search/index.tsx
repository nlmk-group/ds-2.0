import React, { ChangeEvent, useEffect, useRef, useState } from 'react';

import { ELocaleMapping } from '@components/declaration';
import IconSearchOutlined24 from '@components/Icon/IconsDirectory/System/SearchOutlined/24';
import StaticIcon from '@components/Icon/StaticIcon';
import { Input } from '@components/index';

import styles from './Search.module.scss';

import { useLocaleValue, useSetSearchValue } from '../../context';
import { useDebounce } from '../../hooks';
import { SEARCH_TEXTS } from './constants';

interface ISearchProps {
  autoFocusSearch?: boolean;
  isDropdownOpen?: boolean;
}

const Search = ({ autoFocusSearch = false, isDropdownOpen = false }: ISearchProps) => {
  const setSearchValue = useSetSearchValue();
  const locale = useLocaleValue() || ELocaleMapping.ru;
  const inputRef = useRef<HTMLInputElement>(null);

  const [value, setValue] = useState('');
  const texts = SEARCH_TEXTS[locale];

  const debounceValue = useDebounce(value, 200);

  useEffect(() => {
    if (setSearchValue) {
      setSearchValue(debounceValue);
    }
  }, [debounceValue]);

  useEffect(() => {
    if (autoFocusSearch && isDropdownOpen && inputRef.current) {
      // Чтобы анимация открытия dropdown не сбивала фокус
      const timeoutId = setTimeout(() => {
        inputRef.current?.focus();
      }, 100);

      return () => clearTimeout(timeoutId);
    }
  }, [autoFocusSearch, isDropdownOpen]);

  const handleSearch = (event: ChangeEvent<HTMLInputElement> & ChangeEvent<HTMLTextAreaElement>) =>
    setValue(event.target.value);

  return (
    <div className={styles.search}>
      <Input
        inputRef={inputRef}
        className={styles['search-field']}
        icon={<StaticIcon glyph={IconSearchOutlined24} />}
        value={value}
        placeholder={texts.placeholder}
        onChange={handleSearch}
      />
    </div>
  );
};

export default Search;
