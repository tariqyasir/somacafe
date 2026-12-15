import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { HelpCenterCollapse } from '.';

export default {
  title: 'Atoms/Common/HelpCenterCollapse',
  component: HelpCenterCollapse,
} as ComponentMeta<typeof HelpCenterCollapse>;

const Template: ComponentStory<typeof HelpCenterCollapse> = (args) => (
  <HelpCenterCollapse {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'HelpCenterCollapse',
};
