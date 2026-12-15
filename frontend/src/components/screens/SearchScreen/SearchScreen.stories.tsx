import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { SearchScreen } from '.';

export default {
  title: 'Screens/SearchScreen',
  component: SearchScreen,
} as ComponentMeta<typeof SearchScreen>;

const Template: ComponentStory<typeof SearchScreen> = (args) => (
  <SearchScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
