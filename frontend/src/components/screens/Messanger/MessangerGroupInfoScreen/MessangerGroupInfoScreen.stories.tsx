import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { MessangerGroupInfoScreen } from '.';

export default {
  title: 'Screens/Messanger/MessangerGroupInfoScreen',
  component: MessangerGroupInfoScreen,
} as ComponentMeta<typeof MessangerGroupInfoScreen>;

const Template: ComponentStory<typeof MessangerGroupInfoScreen> = () => (
  <MessangerGroupInfoScreen />
);

export const Basic = Template.bind({});

Basic.args = {};
