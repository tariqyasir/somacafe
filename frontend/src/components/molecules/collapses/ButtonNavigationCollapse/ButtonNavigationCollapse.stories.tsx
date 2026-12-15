import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { ButtonNavigationCollapse } from '.';

export default {
  title: 'Molecules/Collapses/ButtonNavigationCollapse',
  component: ButtonNavigationCollapse,
} as ComponentMeta<typeof ButtonNavigationCollapse>;

const Template: ComponentStory<typeof ButtonNavigationCollapse> = (args) => (
  <ButtonNavigationCollapse {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'ButtonNavigationCollapse',
  label: 'Collapse button',
};
