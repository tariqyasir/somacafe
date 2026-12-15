import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { ExploreScreen } from '.';

export default {
  title: 'Screens/ExploreScreen',
  component: ExploreScreen,
} as ComponentMeta<typeof ExploreScreen>;

const Template: ComponentStory<typeof ExploreScreen> = (args) => (
  <ExploreScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
