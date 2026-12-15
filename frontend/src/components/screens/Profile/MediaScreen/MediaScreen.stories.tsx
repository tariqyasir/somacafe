import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { MediaScreen } from '.';

export default {
  title: 'Screens/Profile/MediaScreen',
  component: MediaScreen,
} as ComponentMeta<typeof MediaScreen>;

const Template: ComponentStory<typeof MediaScreen> = (args) => (
  <MediaScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
