import React, { useState, useEffect } from 'react';

import classNames from 'classnames';
import { Field, useFormikContext } from 'formik';

import PrivacySVG_1 from '@/assets/icons/privacy-following.svg';
import PrivacySVG_2 from '@/assets/icons/privacy-mentioned.svg';
import PrivacySVG_0 from '@/assets/icons/privacy-world.svg';
import WorldIcon from '@/assets/icons/world.svg';
import { useClickOut } from '@/utils/hooks/useClickOut';

const labels = {
  0: 'Everyone',
  1: 'People you follow',
  2: 'Only people you mention',
};

export type RadioWithLabelProps = {
  id?: string;
  Icon?: any;
  name?: string;
  children?: any;
  value?: any;
  checked?: boolean;
};

function RadioWithLabel({
  id,
  Icon,
  name = 'privacy',
  children,
  value,
}: RadioWithLabelProps) {
  return (
    <div>
      <Field
        type="radio"
        className="hidden peer"
        id={id}
        name={name}
        value={value}
      />
      <label
        className="flex cursor-pointer peer-checked:pointer-events-none items-center peer-checked:text-primary py-8 px-16 hover:bg-primary-20"
        htmlFor={id}
      >
        <div className="flex items-center space-x-8">
          {Icon && (
            <Icon className="fill-current text-primary w-[20px] h-[20px]" />
          )}
          <span>{children}</span>
        </div>
      </label>
    </div>
  );
}

export const PrivacyPicker = ({ pickerId }: any) => {
  const [visible, setVisibility] = useState<boolean>(false);
  const { values } = useFormikContext<any>();

  // @ts-ignore
  const label = labels[values.privacy] || labels[0];
  const bntLabel = `${label} can reply`;

  const refPicker = useClickOut(() => {
    if (visible) {
      setVisibility(false);
    }
  });

  const toggle = (e: any) => {
    e.stopPropagation();
    setVisibility((prev: any) => !prev);
  };

  // for each value change it closes the Picker
  useEffect(() => {
    if (values.privacy !== undefined) {
      setVisibility(false);
    }
  }, [values.privacy]);

  return (
    <div className="relative text-[14px] mt-[24px]">
      <button
        type="button"
        className="flex items-center space-x-8"
        onClick={toggle}
      >
        <WorldIcon className="fill-current text-primary w-[20px] h-[20px]" />
        <span>{bntLabel}</span>
      </button>
      <div
        ref={refPicker}
        data-visible={visible}
        className={classNames(
          'max-w-[295px] overflow-hidden top-[30px] left-0 text-left border rounded-xl absolute z-10 bg-white text-dark',
          visible ? 'h-auto w-full' : 'h-0 w-0 opacity-0'
        )}
      >
        <div className="p-16">
          <div className="font-bold">Who can reply?</div>
          <div>
            Choose who can reply to this post. Anyone mentioned can always
            reply.
          </div>
        </div>

        <div>
          <RadioWithLabel
            Icon={PrivacySVG_0}
            id={`${values.type}-everyone-${pickerId}}`}
            value="0"
          >
            {labels[0]}
          </RadioWithLabel>
          <RadioWithLabel
            Icon={PrivacySVG_1}
            id={`${values.type}-onlyfollower-${pickerId}`}
            value="1"
          >
            {labels[1]}
          </RadioWithLabel>
          <RadioWithLabel
            Icon={PrivacySVG_2}
            id={`${values.type}-onlymentioned-${pickerId}`}
            value="2"
          >
            {labels[2]}
          </RadioWithLabel>
        </div>
      </div>
    </div>
  );
};
