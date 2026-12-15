import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { TopScreen } from '.';

export default {
  title: 'Screens/Search/TopScreen',
  component: TopScreen,
} as ComponentMeta<typeof TopScreen>;

const Template: ComponentStory<typeof TopScreen> = (args) => (
  <TopScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
