import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { ButtonBack } from '.';

export default {
  title: 'Atoms/Buttons/ButtonBack',
  component: ButtonBack,
} as ComponentMeta<typeof ButtonBack>;

const Template: ComponentStory<typeof ButtonBack> = (args) => (
  <ButtonBack {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'ButtonBack',
};
