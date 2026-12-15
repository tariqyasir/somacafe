import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { HelpCenterCategoryScreen } from '.';

export default {
  title: 'Screens/HelpCenter/HelpCenterCategoryScreen',
  component: HelpCenterCategoryScreen,
} as ComponentMeta<typeof HelpCenterCategoryScreen>;

const Template: ComponentStory<typeof HelpCenterCategoryScreen> = (args) => (
  <HelpCenterCategoryScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
