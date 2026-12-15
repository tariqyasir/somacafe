import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { MessangerForm } from '.';

export default {
  title: 'Organisms/Messanger/MessangerForm',
  component: MessangerForm,
} as ComponentMeta<typeof MessangerForm>;

const Template: ComponentStory<typeof MessangerForm> = (args) => (
  <MessangerForm {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
