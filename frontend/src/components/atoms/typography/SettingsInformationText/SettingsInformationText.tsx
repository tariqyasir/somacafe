import { ReactElement, JSXElementConstructor } from 'react';

import classNames from 'classnames';
import cntl from 'cntl';

import IconLiveStreaming from '@/assets/icons/info-information.svg';

export type SettingsInformationTextProps = {
  className?: string;
  summary?: string;
  Icon?: ReactElement<any, string | JSXElementConstructor<any>>;
  WarningText?: string;
};

const rootStyles = cntl`
  settings-information-text
  flex
  justify-between
  w-full
`;

export const SettingsInformationText = ({
  className,
  summary,
  WarningText,
}: SettingsInformationTextProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <b>{summary}</b>
      <div className="flex items-center space-x-[4px]">
        <IconLiveStreaming className="fill-primary hidden md:inline-block w-[12px] h-[12px]" />
        <i> {WarningText}</i>
      </div>
    </div>
  );
};
