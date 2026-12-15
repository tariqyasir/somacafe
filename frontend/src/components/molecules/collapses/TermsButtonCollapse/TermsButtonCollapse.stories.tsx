import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { TermsButtonCollapse } from '.';

export default {
  title: 'Molecules/Collapses/TermsButtonCollapse',
  component: TermsButtonCollapse,
} as ComponentMeta<typeof TermsButtonCollapse>;

const Template: ComponentStory<typeof TermsButtonCollapse> = (args) => (
  <TermsButtonCollapse {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'TermsButtonCollapse',
};
