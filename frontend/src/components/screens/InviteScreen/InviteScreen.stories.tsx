import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { InviteScreen } from '.';

export default {
  title: 'Screens/InviteScreen',
  component: InviteScreen,
} as ComponentMeta<typeof InviteScreen>;

const Template: ComponentStory<typeof InviteScreen> = () => <InviteScreen />;

export const Basic = Template.bind({});

Basic.args = {};
