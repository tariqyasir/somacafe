import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import IconEllipsis from '@/assets/icons/ellipsis.svg';

import { ButtonIcon } from '.';

export default {
  title: 'Atoms/Buttons/ButtonIcon',
  component: ButtonIcon,
} as ComponentMeta<typeof ButtonIcon>;

const Template: ComponentStory<typeof ButtonIcon> = (args) => (
  <ButtonIcon {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  icon: <IconEllipsis />,
};
