import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { StudioRightPanel } from '.';

export default {
  title: 'Organisms/Studio/StudioRightPanel',
  component: StudioRightPanel,
} as ComponentMeta<typeof StudioRightPanel>;

const Template: ComponentStory<typeof StudioRightPanel> = (args) => (
  <StudioRightPanel {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
