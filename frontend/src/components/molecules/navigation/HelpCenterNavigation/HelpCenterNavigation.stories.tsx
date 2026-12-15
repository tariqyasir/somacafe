import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { HelpCenterNavigation } from '.';

export default {
  title: 'Molecules/Navigation/HelpCenterNavigation',
  component: HelpCenterNavigation,
} as ComponentMeta<typeof HelpCenterNavigation>;

const Template: ComponentStory<typeof HelpCenterNavigation> = (args) => (
  <HelpCenterNavigation {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
