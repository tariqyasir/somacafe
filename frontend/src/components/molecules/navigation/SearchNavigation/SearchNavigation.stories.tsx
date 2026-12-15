import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { SearchNavigation } from '.';

export default {
  title: 'Molecules/Navigation/SearchNavigation',
  component: SearchNavigation,
} as ComponentMeta<typeof SearchNavigation>;

const Template: ComponentStory<typeof SearchNavigation> = (args) => (
  <SearchNavigation {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
