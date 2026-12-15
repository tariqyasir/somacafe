import classNames from 'classnames';

import IconAE from '@/assets/icons/american-express.svg';
import IconDiscovery from '@/assets/icons/discovery.svg';
import IconMaster from '@/assets/icons/mastercard.svg';
import IconVisa from '@/assets/icons/visa.svg';

export type IPaymentMethods = {
  className?: string;
  align?: 'right' | 'center';
};

export const BlockPaymentMethods = ({ className, align }: IPaymentMethods) => {
  return (
    <div
      className={classNames(
        'flex items-center space-x-[6px]',
        {
          'justify-center': align === 'center',
          'justify-right': align === 'right',
        },
        className
      )}
    >
      <IconAE className="h-[16px]" />
      <IconVisa className="h-[16px]" />
      <IconMaster className="h-[20px]" />
      <IconDiscovery className="h-[16px] fill-current" />
    </div>
  );
};
