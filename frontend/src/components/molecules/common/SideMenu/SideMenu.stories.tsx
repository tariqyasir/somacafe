import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { SideMenu } from '.';

export default {
  title: 'Molecules/Common/SideMenu',
  component: SideMenu,
} as ComponentMeta<typeof SideMenu>;

const Template: ComponentStory<typeof SideMenu> = (args) => (
  <SideMenu {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'SideMenu',
};
