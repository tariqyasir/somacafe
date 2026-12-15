import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { MessangerSettings } from '.';

export default {
  title: 'Organisms/Messanger/MessangerSettings',
  component: MessangerSettings,
} as ComponentMeta<typeof MessangerSettings>;

const Template: ComponentStory<typeof MessangerSettings> = (args) => (
  <MessangerSettings {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'MessangerSettings',
};
