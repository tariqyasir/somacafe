import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { MessangerModal } from '.';

export default {
  title: 'Organisms/Common/MessangerModal',
  component: MessangerModal,
} as ComponentMeta<typeof MessangerModal>;

const Template: ComponentStory<typeof MessangerModal> = (args) => (
  <MessangerModal {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'MessangerModal',
};
