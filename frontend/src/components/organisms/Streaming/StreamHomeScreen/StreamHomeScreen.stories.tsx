import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { StreamHomeScreen } from '.';

export default {
  title: 'Organisms/Streaming/StreamHomeScreen',
  component: StreamHomeScreen,
} as ComponentMeta<typeof StreamHomeScreen>;

const Template: ComponentStory<typeof StreamHomeScreen> = (args) => (
  <StreamHomeScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
