import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { BlockProfile } from '.';

export default {
  title: 'Organisms/Blocks/BlockProfile',
  component: BlockProfile,
} as ComponentMeta<typeof BlockProfile>;

const Template: ComponentStory<typeof BlockProfile> = (args) => (
  <BlockProfile {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
