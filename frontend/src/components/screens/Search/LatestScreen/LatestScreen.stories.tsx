import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { LatestScreen } from '.';

export default {
  title: 'Screens/Search/LatestScreen',
  component: LatestScreen,
} as ComponentMeta<typeof LatestScreen>;

const Template: ComponentStory<typeof LatestScreen> = (args) => (
  <LatestScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
