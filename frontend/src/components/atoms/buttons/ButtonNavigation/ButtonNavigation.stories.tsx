import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import Icon from '@/assets/icons/info-2.svg';

import { ButtonNavigation } from './ButtonNavigation';

export default {
  title: 'Atoms/Buttons/ButtonNavigation',
  component: ButtonNavigation,
} as ComponentMeta<typeof ButtonNavigation>;

const Template: ComponentStory<typeof ButtonNavigation> = (args) => (
  <ButtonNavigation {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'Text',
};

export const WithIcon = Template.bind({});

WithIcon.args = {
  icon: <Icon />,
  children: 'With icon',
};
