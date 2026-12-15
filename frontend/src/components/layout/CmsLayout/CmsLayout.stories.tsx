import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { CmsLayout } from '.';

export default {
  title: 'Layout/CmsLayout',
  component: CmsLayout,
} as ComponentMeta<typeof CmsLayout>;

const Template: ComponentStory<typeof CmsLayout> = (args) => (
  <CmsLayout {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'CmsLayout',
};
