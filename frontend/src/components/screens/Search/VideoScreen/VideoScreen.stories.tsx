import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { VideoScreen } from '.';

export default {
  title: 'Screens/Search/VideoScreen',
  component: VideoScreen,
} as ComponentMeta<typeof VideoScreen>;

const Template: ComponentStory<typeof VideoScreen> = (args) => (
  <VideoScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
