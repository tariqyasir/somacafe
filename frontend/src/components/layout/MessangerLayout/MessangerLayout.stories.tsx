import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { MessangerLayout } from '.';

export default {
  title: 'Layout/MessangerLayout',
  component: MessangerLayout,
} as ComponentMeta<typeof MessangerLayout>;

const Template: ComponentStory<typeof MessangerLayout> = (args) => (
  <MessangerLayout {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
