import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { StreaminigModuleNavigation } from '.';

export default {
  title: 'Molecules/Navigation/StreaminigModuleNavigation',
  component: StreaminigModuleNavigation,
} as ComponentMeta<typeof StreaminigModuleNavigation>;

const Template: ComponentStory<typeof StreaminigModuleNavigation> = (args) => (
  <StreaminigModuleNavigation {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
