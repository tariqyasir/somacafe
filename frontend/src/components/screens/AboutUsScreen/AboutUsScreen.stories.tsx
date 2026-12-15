import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { AboutUsScreen } from '.';

export default {
  title: 'Screens/AboutUsScreen',
  component: AboutUsScreen,
} as ComponentMeta<typeof AboutUsScreen>;

const Template: ComponentStory<typeof AboutUsScreen> = (args) => (
  <AboutUsScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
