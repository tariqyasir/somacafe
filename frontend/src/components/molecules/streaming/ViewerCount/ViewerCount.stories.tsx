import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { ViewerCount } from './ViewerCount';

export default {
  title: 'Molecules/Blocks/BlockPost',
  component: ViewerCount,
} as ComponentMeta<typeof ViewerCount>;

const Template: ComponentStory<typeof ViewerCount> = (args) => (
  <ViewerCount {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
