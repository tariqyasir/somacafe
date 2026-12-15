import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { BlockHelpCenterCategories } from '.';

export default {
  title: 'Organisms/Helpcenter/BlockHelpCenterCategories',
  component: BlockHelpCenterCategories,
} as ComponentMeta<typeof BlockHelpCenterCategories>;

const Template: ComponentStory<typeof BlockHelpCenterCategories> = (args) => (
  <BlockHelpCenterCategories {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
