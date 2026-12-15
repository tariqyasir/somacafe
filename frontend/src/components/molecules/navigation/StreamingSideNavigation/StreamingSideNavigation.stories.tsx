import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { StreamingSideNavigation } from '.';

export default {
  title: 'Molecules/Navigation/StreamingSideNavigation',
  component: StreamingSideNavigation,
} as ComponentMeta<typeof StreamingSideNavigation>;

const Template: ComponentStory<typeof StreamingSideNavigation> = (args) => (
  <StreamingSideNavigation {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
