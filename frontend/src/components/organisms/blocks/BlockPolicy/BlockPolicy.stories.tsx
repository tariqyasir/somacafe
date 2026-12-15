import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { BlockPolicy } from '.';

export default {
  title: 'Organisms/Blocks/BlockPolicy',
  component: BlockPolicy,
} as ComponentMeta<typeof BlockPolicy>;

const Template: ComponentStory<typeof BlockPolicy> = (args) => (
  <BlockPolicy {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
