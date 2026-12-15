import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { NavigationSettings } from '.';

export default {
  title: 'Molecules/Navigation/NavigationSettings',
  component: NavigationSettings,
} as ComponentMeta<typeof NavigationSettings>;

const Template: ComponentStory<typeof NavigationSettings> = (args) => (
  <NavigationSettings {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
