import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Dropdown } from '.';

export default {
  title: 'Molecules/Common/Dropdown',
  component: Dropdown,
} as ComponentMeta<typeof Dropdown>;

const Template: ComponentStory<typeof Dropdown> = (args) => (
  <Dropdown {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'Dropdown',
  trigger: <div>TRIGGER</div>,
};
