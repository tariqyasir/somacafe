import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { SideNavigation } from '.';

export default {
  title: 'Molecules/Navigation/SideNavigation',
  component: SideNavigation,
} as ComponentMeta<typeof SideNavigation>;

const Template: ComponentStory<typeof SideNavigation> = (args) => (
  <SideNavigation {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
