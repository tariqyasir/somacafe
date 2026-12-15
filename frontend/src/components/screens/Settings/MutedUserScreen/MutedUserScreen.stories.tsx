import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { MutedUserScreen } from '.';
import initialData from './data/muted-users.json';

export default {
  title: 'Screens/Settings/MutedUserScreen',
  component: MutedUserScreen,
} as ComponentMeta<typeof MutedUserScreen>;

const Template: ComponentStory<typeof MutedUserScreen> = (args) => (
  <MutedUserScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  initialData,
};
