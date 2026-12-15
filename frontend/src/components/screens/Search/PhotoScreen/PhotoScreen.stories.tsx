import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { PhotoScreen } from '.';

export default {
  title: 'Screens/Search/PhotoScreen',
  component: PhotoScreen,
} as ComponentMeta<typeof PhotoScreen>;

const Template: ComponentStory<typeof PhotoScreen> = (args) => (
  <PhotoScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
