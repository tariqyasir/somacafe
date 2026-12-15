import { ReactNode, useState } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';
import { usePopper } from 'react-popper';
import { CSSTransition } from 'react-transition-group';
import useMedia from 'use-media';

import Portal from '@/components/atoms/common/Portal';
import { stopPrevent } from '@/utils/helpers/preventClick';
import { useClickOut } from '@/utils/hooks/useClickOut';

import { Modal } from '../Modal';

export type DropdownProps = {
  className?: string;
  children?: string | ReactNode;
  trigger?: string | ReactNode;
  minWidth?: number;
  maxWidth?: number;
  header?: string;
  isCloseOnActionClick?: boolean;
};

const rootStyles = cntl`
  dropdown
`;

export const Dropdown = ({
  className,
  children,
  trigger,
  minWidth = 200,
  maxWidth = 200,
  header,
  isCloseOnActionClick = true,
}: DropdownProps) => {
  const [open, setOpen] = useState(false);
  const isWide = useMedia({ minWidth: '768px' });
  const [referenceElement, setReferenceElement] = useState(null);
  const [popperElement, setPopperElement] = useState(null);
  const { styles, attributes } = usePopper(referenceElement, popperElement, {
    placement: 'bottom-end',
  });
  useClickOut(() => {
    setOpen(false);
  }, referenceElement);
  function handleClose(e: any) {
    stopPrevent(e);
    if (isCloseOnActionClick) {
      setOpen(false);
    }
    return null;
  }
  return (
    <div className={classNames(rootStyles, className)}>
      {!isWide && (
        <Modal
          className="md:hidden"
          header={header}
          isOpen={open}
          onClose={() => setOpen(false)}
        >
          <div onClick={handleClose}>{children}</div>
        </Modal>
      )}
      <div
        onClick={(e) => {
          stopPrevent(e);
          setOpen(!open);
        }}
        type="button"
        // @ts-ignore
        ref={setReferenceElement}
      >
        {trigger}
      </div>
      <Portal>
        <CSSTransition
          in={open}
          classNames={{
            enter: 'opacity-0',
            enterActive: 'opacity-0',
            exit: 'opacity-0',
            exitActive: 'opacity-0',
            enterDone: 'opacity-100',
          }}
          unmountOnExit
          timeout={{ enter: 0, exit: 300 }}
        >
          <div
            // @ts-ignore
            ref={setPopperElement}
            onClick={handleClose}
            className={classNames(
              'z-50 hidden transition-opacity md:block bg-white dark:bg-dark text-dark shadow-lg overflow-hidden rounded-xl',
              {
                'pointer-events-none opacity-0': !open,
              }
            )}
            style={{
              ...styles.popper,
              minWidth: `${minWidth}px`,
              maxWidth: `${maxWidth}px`,
            }}
            {...attributes.popper}
          >
            {children}
          </div>
        </CSSTransition>
      </Portal>
    </div>
  );
};
