import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { ButtonMenu } from '.';

export default {
  title: 'Atoms/Buttons/ButtonMenu',
  component: ButtonMenu,
} as ComponentMeta<typeof ButtonMenu>;

const Template: ComponentStory<typeof ButtonMenu> = (args) => (
  <ButtonMenu {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
