import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { BlockUsers } from '.';

export default {
  title: 'Organisms/Blocks/BlockUsers',
  component: BlockUsers,
} as ComponentMeta<typeof BlockUsers>;

const Template: ComponentStory<typeof BlockUsers> = (args) => (
  <BlockUsers {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
