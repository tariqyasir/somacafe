import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { MyStyleScreen } from '.';

export default {
  title: 'Screens/Settings/MyStyleScreen',
  component: MyStyleScreen,
} as ComponentMeta<typeof MyStyleScreen>;

const Template: ComponentStory<typeof MyStyleScreen> = () => <MyStyleScreen />;

export const Basic = Template.bind({});

Basic.args = {
  children: 'MyStyleScreen',
};
