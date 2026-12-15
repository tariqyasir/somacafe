import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { ButtonClose } from './ButtonClose';

export default {
  title: 'Atoms/Buttons/ButtonClose',
  component: ButtonClose,
} as ComponentMeta<typeof ButtonClose>;

const Template: ComponentStory<typeof ButtonClose> = (args) => (
  <ButtonClose {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
