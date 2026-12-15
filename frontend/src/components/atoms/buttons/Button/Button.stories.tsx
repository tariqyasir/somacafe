import React from 'react';

import { ComponentStory, ComponentMeta } from '@storybook/react';

import Icon from '@/assets/icons/pen.svg';

import { Button } from './Button';

export default {
  title: 'Atoms/Buttons/Button',
  component: Button,
} as ComponentMeta<typeof Button>;

const basic: ComponentStory<typeof Button> = (args) => <Button {...args} />;

export const Primary = basic.bind({});

Primary.args = {
  children: 'Hello World',
};

export const WithIconAfter = basic.bind({});

WithIconAfter.args = {
  children: 'Icon after',
  iconAfter: <Icon />,
};

export const WithIconBefore = basic.bind({});

WithIconBefore.args = {
  children: 'Icon before',
  iconBefore: <Icon />,
};

export const isLoading = basic.bind({});

isLoading.args = {
  children: 'With loading',
  isLoading: true,
};
