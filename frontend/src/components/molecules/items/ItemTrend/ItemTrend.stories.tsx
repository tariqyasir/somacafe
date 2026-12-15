import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { ItemTrend } from '.';

export default {
  title: 'Molecules/Items/ItemTrend',
  component: ItemTrend,
} as ComponentMeta<typeof ItemTrend>;

const Template: ComponentStory<typeof ItemTrend> = (args) => (
  <ItemTrend {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  name: '#hashtag',
  id: '123',
  count: 20000,
};
