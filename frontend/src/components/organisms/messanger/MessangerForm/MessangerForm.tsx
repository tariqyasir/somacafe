import { useState, useEffect, useRef } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

import { Button } from '@/components/atoms/buttons/Button';
import { Input } from '@/components/atoms/forms/Input';
import { focusInput } from '@/utils/helpers/focusInput';
import { isMobile } from '@/utils/helpers/isMobile';

export type MessangerFormProps = {
  className?: string;
  value?: string;
  onSubmit?: (message: string) => void;
  id?: string;
};

const rootStyles = cntl`
  messanger-form
  space-x-8
  flex
  items-end
  bg-white
  dark:bg-dark
  z-10
  pt-[16px]
`;

export const MessangerForm = ({
  className,
  onSubmit,
  value,
  id,
}: MessangerFormProps) => {
  const [message, setMessage] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (value) {
      setMessage(value);
    } else {
      setMessage('');
    }

    if (inputRef.current && value) {
      inputRef.current.focus();
    }
  }, [inputRef, value, id]);

  const handleSubmit = () => {
    if (onSubmit && message) {
      onSubmit(message);
      focusInput(inputRef);
    }
    setMessage('');
  };

  const handleKeyPress = (event: any) => {
    if (!isMobile()) {
      if (event.key === 'Enter' && !event.shiftKey) {
        handleSubmit();
      }
    }
  };

  return (
    <div className={classNames(rootStyles, className)}>
      <Input
        ref={inputRef}
        textarea
        id="message"
        className="w-full"
        placeholder="Type message"
        value={message}
        isFocusOnRender
        onKeyPress={handleKeyPress}
        onChange={(e) => setMessage(e.target.value)}
      />
      <Button isAuto onClick={handleSubmit}>
        {value ? 'Edit' : 'Send'}
      </Button>
    </div>
  );
};
