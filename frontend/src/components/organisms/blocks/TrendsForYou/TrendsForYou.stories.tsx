import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { TrendsForYou } from '.';

export default {
  title: 'Organisms/Blocks/TrendsForYou',
  component: TrendsForYou,
} as ComponentMeta<typeof TrendsForYou>;

const Template: ComponentStory<typeof TrendsForYou> = (args) => (
  <TrendsForYou {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
