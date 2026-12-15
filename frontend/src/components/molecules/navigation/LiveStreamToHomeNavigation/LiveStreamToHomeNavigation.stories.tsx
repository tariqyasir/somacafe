import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { LiveStreamToHomeNavigation } from '.';

export default {
  title: 'Molecules/Navigation/LiveStreamToHomeNavigation',
  component: LiveStreamToHomeNavigation,
} as ComponentMeta<typeof LiveStreamToHomeNavigation>;

const Template: ComponentStory<typeof LiveStreamToHomeNavigation> = (args) => (
  <LiveStreamToHomeNavigation {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
