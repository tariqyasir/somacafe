import { ReactNode, useEffect } from 'react';

import clsx from 'classnames';
import cntl from 'cntl';
import { CSSTransition } from 'react-transition-group';

import IconClose from '@/assets/icons/close-circle.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { ButtonIcon } from '@/components/atoms/buttons/ButtonIcon';
import Portal from '@/components/atoms/common/Portal';

export type ModalProps = {
  className?: string;
  children?: string | ReactNode;
  isOpen: boolean;
  onClose: () => void;
  header?: string | ReactNode;
  footer?: string | ReactNode;
  maxWidth?: number;
  isAutoWidth?: boolean;
  isFull?: boolean;
  isCancelButton?: boolean;
};

const rootStyles = cntl`
  modal
  fixed
  left-0
  top-0
  right-0
  bottom-0
  bg-blackblack/75
  transition
  overflow-auto
  flex
  items-center
  justify-center
  z-50
  md:pt-0
`;

const contentStyles = cntl`
  mt-auto
  md:m-auto
  w-full
`;

export const Modal = ({
  className,
  children,
  isOpen,
  header,
  footer,
  onClose,
  maxWidth,
  isAutoWidth,
  isFull = false,
  isCancelButton = false,
}: ModalProps) => {
  const closeOnEscapeKeyDown = (e: { charCode: any; keyCode: any }) => {
    if ((e.charCode || e.keyCode) === 27) {
      onClose();
    }
  };

  useEffect(() => {
    document.body.addEventListener('keydown', closeOnEscapeKeyDown);
    return function cleanup() {
      document.body.removeEventListener('keydown', closeOnEscapeKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const body = document.querySelector('body');

    if (body) {
      if (isOpen) {
        body.style.overflow = 'hidden';
      } else {
        body.style.overflow = '';
      }
    }

    return function cleanup() {
      if (body) {
        body.style.overflow = '';
      }
    };
  }, [isOpen]);

  return (
    <Portal>
      <CSSTransition
        in={isOpen}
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
          className={clsx(className, { 'pt-24': !isFull }, rootStyles)}
          onMouseDown={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onClose();
          }}
        >
          <div
            className={clsx(contentStyles, {
              'max-w-[500px] w-full': !isAutoWidth,
              'pt-24 md:py-24': !isFull,
              'h-[var(--app-height)] overflow-hidden': isFull,
            })}
            style={{ maxWidth: `${maxWidth}px` }}
            onMouseDown={(e) => {
              e.stopPropagation();
            }}
          >
            <div
              className={clsx('relative', {
                'bg-white dark:bg-dark md:rounded-xl shadow-sm rounded-t-xl':
                  !isFull,
                'h-full': isFull,
              })}
            >
              {!isFull && (
                <div
                  className={clsx('min-h-[40px]', {
                    'font-bold px-16 pt-16': typeof header === 'string',
                  })}
                >
                  {header}
                </div>
              )}

              <div className={clsx('h-full', { 'p-16': !isFull })}>
                <div className="pb-8 block absolute top-[8px] right-[8px] z-10">
                  <ButtonIcon icon={<IconClose />} onClick={onClose} />
                </div>

                {children}
                {footer && <div className="p-16">{footer}</div>}
                {isCancelButton && ( // Conditionally render the cancel button
                  <div className="flex justify-end mt-4">
                    <Button
                      category="modalcancelbutton"
                      onClick={onClose}
                      className="mr-4"
                    >
                      Cancel
                    </Button>
                  </div>
                )}
                {/* <Button className="block md:hidden mt-16" onClick={onClose}>
                  Close
                </Button> */}
              </div>
            </div>
          </div>
        </div>
      </CSSTransition>
    </Portal>
  );
};

export default Modal;
