import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { ResetScreen } from '.';

export default {
  title: 'Screens/ResetScreen',
  component: ResetScreen,
} as ComponentMeta<typeof ResetScreen>;

const Template: ComponentStory<typeof ResetScreen> = (args) => (
  <ResetScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'ResetScreen',
};
