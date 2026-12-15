import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { MessangerSearch } from '.';

export default {
  title: 'Organisms/Messanger/MessangerSearch',
  component: MessangerSearch,
} as ComponentMeta<typeof MessangerSearch>;

const Template: ComponentStory<typeof MessangerSearch> = (args) => (
  <MessangerSearch {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
