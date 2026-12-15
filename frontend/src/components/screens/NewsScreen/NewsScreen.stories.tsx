import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { NewsScreen } from '.';

export default {
  title: 'Screens/NewsScreen',
  component: NewsScreen,
} as ComponentMeta<typeof NewsScreen>;

const Template: ComponentStory<typeof NewsScreen> = (args) => (
  <NewsScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
