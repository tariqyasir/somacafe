import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { PolicyScreen } from '.';

export default {
  title: 'Screens/PolicyScreen',
  component: PolicyScreen,
} as ComponentMeta<typeof PolicyScreen>;

const Template: ComponentStory<typeof PolicyScreen> = (args) => (
  <PolicyScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
