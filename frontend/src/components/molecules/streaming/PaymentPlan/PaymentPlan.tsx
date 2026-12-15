import classNames from 'classnames';
import cntl from 'cntl';

import IconCorrect from '@/assets/icons/correct.svg';
import IconIncorrect from '@/assets/icons/cross.svg';
import { Title } from '@/components/atoms/common/Title';

export type PaymentPlanProps = {
  className?: string;
  plan: string;
  monthly: number;
  yearly: number;
  isMonthly: boolean;
  videostorage: string;
  bandwidth: string;
  multistream: string;
  onscreenguest: string;
  isSomaadvertising: boolean;
  isSomabranding: boolean;
  isTipping: boolean;
  isOverlays: boolean;
  isLivechat: boolean;
  isAddtag: boolean;
};

const rootStyles = cntl`
  payment-plan
`;

export const PaymentPlan = ({
  className,
  plan,
  yearly,
  monthly,
  videostorage,
  bandwidth,
  multistream,
  onscreenguest,
  isSomaadvertising,
  isSomabranding,
  isTipping,
  isOverlays,
  isLivechat,
  isAddtag,
  isMonthly,
}: PaymentPlanProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <div className="flex flex-row w-full min-w-[200px]">
        <div className="w-2/3">
          <Title>
            <b className="dark:text-white text-[24px]">{plan}</b>
          </Title>
          {isMonthly ? <p>$ {monthly}</p> : <p>$ {yearly}</p>}
          <p className="text-grey text-[12px] underline font-bold">General</p>

          <div className="text-[10px] items-center ">
            <div>
              Storage: <b className="text-primary">{videostorage}</b>
            </div>
            <div>
              Bandwidth: <b className="text-primary">{bandwidth}</b>
            </div>
            <div>
              MultiStream: <b className="text-primary">{multistream} Channel</b>
            </div>
            <div>
              On Screen Guest:{' '}
              <b className="text-primary">{onscreenguest} Guest</b>
            </div>
          </div>

          <p className="text-grey text-[12px] underline font-bold">
            Additional Services
          </p>
          <div className="flex flex-row text-[10px] items-center space-x-[4px]">
            {isSomaadvertising ? (
              <IconCorrect className="w-[10px]" />
            ) : (
              <IconIncorrect className="w-[10px]" />
            )}
            <div>Soma Advertising</div>
          </div>
          <div className="flex flex-row text-[10px] items-center space-x-[4px]">
            {isSomabranding ? (
              <IconCorrect className="w-[10px]" />
            ) : (
              <IconIncorrect className="w-[10px]" />
            )}
            <div>Disable Soma Branding</div>
          </div>
          <div className="flex flex-row text-[10px] items-center space-x-[4px]">
            {isTipping ? (
              <IconCorrect className="w-[10px]" />
            ) : (
              <IconIncorrect className="w-[10px]" />
            )}
            <div>Tipping</div>
          </div>
          <div className="flex flex-row text-[10px] items-center space-x-[4px]">
            {isOverlays ? (
              <IconCorrect className="w-[10px]" />
            ) : (
              <IconIncorrect className="w-[10px]" />
            )}
            <div>Overlays and extra:</div>
          </div>

          <div className="flex flex-row text-[10px] items-center space-x-[4px]">
            {isLivechat ? (
              <IconCorrect className="w-[10px]" />
            ) : (
              <IconIncorrect className="w-[10px]" />
            )}
            <div>Live Chat</div>
          </div>
          <div className="flex flex-row text-[10px] items-center space-x-[4px]">
            {isAddtag ? (
              <IconCorrect className="w-[10px]" />
            ) : (
              <IconIncorrect className="w-[10px]" />
            )}
            <div>Advertisement Tag</div>
          </div>
        </div>
      </div>
    </div>
  );
};
