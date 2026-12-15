import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { ConnectScreen } from '.';

export default {
  title: 'Screens/ConnectScreen',
  component: ConnectScreen,
} as ComponentMeta<typeof ConnectScreen>;

const Template: ComponentStory<typeof ConnectScreen> = (args) => (
  <ConnectScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
