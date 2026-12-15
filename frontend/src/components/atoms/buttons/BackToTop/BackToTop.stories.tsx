import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { BackToTop } from '.';

export default {
  title: 'Atoms/Buttons/BackToTop',
  component: BackToTop,
} as ComponentMeta<typeof BackToTop>;

const Template: ComponentStory<typeof BackToTop> = (args) => (
  <BackToTop {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
