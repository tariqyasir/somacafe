import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { MessangerBack } from '.';

export default {
  title: 'Molecules/Messanger/MessangerBack',
  component: MessangerBack,
} as ComponentMeta<typeof MessangerBack>;

const Template: ComponentStory<typeof MessangerBack> = (args) => (
  <MessangerBack {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
