import { ReactNode, useState, useEffect, useRef, forwardRef } from 'react';

import clsx from 'classnames';
import cntl from 'cntl';
import mergeRefs from 'react-merge-refs';

import { PasswordToggle } from '@/components/atoms/buttons/PasswordToggle';
import { focusInput } from '@/utils/helpers/focusInput';

export type Props = {
  className?: string;
  label?: string;
  value: string;
  onChange: (e: any) => void;
  onFocus?: (e: any) => void;
  onBlur?: (e: any) => void;
  onKeyPress?: (e: any) => void;
  isRequired?: boolean;
  type?: 'text' | 'password';
  placeholder?: string;
  error?: string | boolean;
  name?: string;
  labelSibling?: ReactNode;
  id: string;
  isSearch?: boolean;
  isFocusOnRender?: boolean;
  textarea?: boolean;
};

const rootStyles = cntl`
  input
`;

const labelStyles = cntl`
  block
  mb-8
`;

const inputStyles = cntl`
  px-16
  bg-white-darken
  outline-0
  focus:border-primary
  text-dark
  w-full
  rounded-[25px]
  border
`;

export const Input = forwardRef(
  (
    {
      className,
      label,
      value,
      onChange,
      isRequired,
      type,
      placeholder,
      error,
      name,
      labelSibling,
      onKeyPress,
      id,
      isSearch,
      isFocusOnRender,
      onFocus,
      onBlur,
      textarea,
      ...rest
    }: Props,
    ref: any
  ) => {
    const [passwordVisible, setPasswordVisible] = useState(false);
    const [stateType, setStateType] = useState(type);
    const isPassword = type === 'password';
    const localRef = useRef<HTMLInputElement | null>(null);

    const Root = textarea ? 'textarea' : 'input';

    useEffect(() => {
      if (localRef.current && isFocusOnRender) {
        focusInput(localRef);
      }
    }, [localRef, isFocusOnRender]);

    useEffect(() => {
      if (textarea && localRef.current) {
        localRef.current.style.height = 'auto';
        localRef.current.style.height = `${
          localRef.current.scrollHeight - 16
        }px`;
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [value]);

    return (
      <div className={clsx(rootStyles, className)}>
        {label && (
          <div className="flex justify-between items-center">
            <label className={labelStyles} htmlFor={id}>
              {label}
              {isRequired && <span className="text-primary">*</span>}
            </label>
            {labelSibling}
          </div>
        )}

        <div className="relative">
          <Root
            onFocus={onFocus}
            onBlur={onBlur}
            ref={mergeRefs([localRef, ref])}
            className={clsx(
              inputStyles,
              {
                'pr-[68px]': isPassword,
                'border-white-darken-2': !error,
                'border-red': error,
                'resize-none py-[11px] align-middle !h-[150px] max-h-[250px]':
                  !!textarea,
              },
              isSearch
                ? 'h-[30px] lg:h-[45px] text-sm lg:text-base'
                : 'h-[45px]'
            )}
            id={id}
            onChange={onChange}
            value={value}
            type={stateType}
            name={name}
            placeholder={placeholder}
            onKeyPress={onKeyPress}
            {...rest}
          />
          {isPassword && (
            <PasswordToggle
              className="absolute top-0 right-0"
              isActive={passwordVisible}
              onChange={(isActive, fieldType) => {
                setPasswordVisible(isActive);
                setStateType(fieldType);
              }}
            />
          )}
        </div>

        {error && typeof error === 'string' && (
          <div className="mt-8 text-xs text-red font-bold">{error}</div>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
