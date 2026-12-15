import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { HelpCenterHeader } from '.';

export default {
  title: 'Molecules/Helpcenter/HelpCenterHeader',
  component: HelpCenterHeader,
} as ComponentMeta<typeof HelpCenterHeader>;

const Template: ComponentStory<typeof HelpCenterHeader> = (args) => (
  <HelpCenterHeader {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
