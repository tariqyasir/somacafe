import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { StudioLeftPanel } from '.';

export default {
  title: 'Organisms/Studio/StudioLeftPanel',
  component: StudioLeftPanel,
} as ComponentMeta<typeof StudioLeftPanel>;

const Template: ComponentStory<typeof StudioLeftPanel> = (args) => (
  <StudioLeftPanel {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
