import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { BlockedUserScreen } from '.';
import initialData from './data/blocked-users.json';

export default {
  title: 'Screens/Settings/BlockedUserScreen',
  component: BlockedUserScreen,
} as ComponentMeta<typeof BlockedUserScreen>;

const Template: ComponentStory<typeof BlockedUserScreen> = (args) => (
  <BlockedUserScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  initialData,
};
