import React from 'react';

import { ComponentStory, ComponentMeta } from '@storybook/react';

import { ThemeToggler } from './ThemeToggler';

export default {
  title: 'Atoms/Buttons/ThemeToggler',
  component: ThemeToggler,
} as ComponentMeta<typeof ThemeToggler>;

const Template: ComponentStory<typeof ThemeToggler> = (args) => (
  <ThemeToggler {...args} />
);

export const Primary = Template.bind({});

Primary.args = {};
