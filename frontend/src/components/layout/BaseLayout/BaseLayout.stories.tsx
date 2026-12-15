import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { BaseLayout } from '.';

export default {
  title: 'Layout/BaseLayout',
  component: BaseLayout,
} as ComponentMeta<typeof BaseLayout>;

const Template: ComponentStory<typeof BaseLayout> = (args) => (
  <BaseLayout {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'Children here',
};
