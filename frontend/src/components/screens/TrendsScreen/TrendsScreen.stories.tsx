import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { TrendsScreen } from '.';

export default {
  title: 'Screens/TrendsScreen',
  component: TrendsScreen,
} as ComponentMeta<typeof TrendsScreen>;

const Template: ComponentStory<typeof TrendsScreen> = (args) => (
  <TrendsScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
