import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { AdminDashboardNavigation } from '.';

export default {
  title: 'Molecules/Navigation/AdminDashboardNavigation',
  component: AdminDashboardNavigation,
} as ComponentMeta<typeof AdminDashboardNavigation>;

const Template: ComponentStory<typeof AdminDashboardNavigation> = (args) => (
  <AdminDashboardNavigation {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
