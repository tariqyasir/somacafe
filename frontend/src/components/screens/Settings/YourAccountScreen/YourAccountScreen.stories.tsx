import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { YourAccountScreen } from '.';

export default {
  title: 'Screens/Settings/YourAccountScreen',
  component: YourAccountScreen,
} as ComponentMeta<typeof YourAccountScreen>;

const Template: ComponentStory<typeof YourAccountScreen> = () => (
  <YourAccountScreen />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'YourAccountScreen',
};
