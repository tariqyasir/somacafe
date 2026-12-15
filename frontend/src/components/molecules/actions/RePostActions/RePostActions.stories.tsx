import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { RePostActions } from '.';

export default {
  title: 'Molecules/Actions/RePostActions',
  component: RePostActions,
} as ComponentMeta<typeof RePostActions>;

const Template: ComponentStory<typeof RePostActions> = (args) => (
  <RePostActions {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
