import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { StudioCenterPanel } from '.';

export default {
  title: 'Organisms/Studio/StudioCenterPanel',
  component: StudioCenterPanel,
} as ComponentMeta<typeof StudioCenterPanel>;

const Template: ComponentStory<typeof StudioCenterPanel> = (args) => (
  <StudioCenterPanel {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
