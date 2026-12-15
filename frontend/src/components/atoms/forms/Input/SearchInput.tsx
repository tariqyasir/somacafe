import { useCallback, useState, useEffect } from 'react';

import { debounce } from 'lodash';

import { isValidSearch } from '@/utils/helpers/isValidSearch';

import { Input } from './Input';

export interface SearchInputProps {
  className?: string;
  onSearch: (value: string) => void;
  onFocus?: (value: string) => void;
  onBlur?: (value: string) => void;
  onChange?: (event: any) => void;
  value?: string;
  isFocusOnRender?: boolean;
  placeholder?: string;
}

export const SearchInput = ({
  onSearch,
  className,
  isFocusOnRender,
  onFocus,
  onBlur,
  value,
  onChange,
  ...rest
}: SearchInputProps) => {
  const [valueState, setValueState] = useState('');
  // const [error, setError] = useState(false);

  useEffect(() => {
    if (value !== undefined) {
      setValueState(value);
    }
  }, [value]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const delayedQuery = useCallback(
    debounce((q, valid) => {
      if (onSearch && valid) {
        onSearch(q);
      }
    }, 500),
    []
  );

  const handleChange = (e: any) => {
    const isValid = isValidSearch(e.target.value);
    setValueState(e.target.value);

    if (e.target.value === '' && onSearch) {
      onSearch('');
    }

    if (onChange) {
      onChange(e);
    }

    delayedQuery(e.target.value, isValid);
    // setError(!isValid);
  };
  return (
    <Input
      onFocus={onFocus}
      onBlur={onBlur}
      // error={error}
      className={className}
      onKeyPress={async (event) => {
        if (event.key === 'Enter' && event.target.value.length > 2) {
          await onSearch(event.target.value);
        }
      }}
      isFocusOnRender={isFocusOnRender}
      onChange={handleChange}
      value={valueState}
      id="search"
      {...rest}
    />
  );
};
