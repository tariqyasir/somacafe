import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { TransactionsScreen } from '.';

export default {
  title: 'Screens/Settings/TransactionsScreen',
  component: TransactionsScreen,
} as ComponentMeta<typeof TransactionsScreen>;

const Template: ComponentStory<typeof TransactionsScreen> = () => (
  <TransactionsScreen />
);

export const Basic = Template.bind({});

Basic.args = {};
