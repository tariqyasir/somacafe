import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { HelpCenterCategoryBlock } from '.';

export default {
  title: 'Molecules/Helpcenter/HelpCenterCategoryBlock',
  component: HelpCenterCategoryBlock,
} as ComponentMeta<typeof HelpCenterCategoryBlock>;

const Template: ComponentStory<typeof HelpCenterCategoryBlock> = (args) => (
  <HelpCenterCategoryBlock {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
