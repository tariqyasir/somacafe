import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { ProfileScreen } from './ProfileScreen';

export default {
  title: 'Screens/ProfileScreen',
  component: ProfileScreen,
} as ComponentMeta<typeof ProfileScreen>;

const Template: ComponentStory<typeof ProfileScreen> = (args) => (
  <ProfileScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
