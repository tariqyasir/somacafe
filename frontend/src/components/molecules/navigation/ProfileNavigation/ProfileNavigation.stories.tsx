import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { ProfileNavigation } from '.';

export default {
  title: 'Molecules/Navigation/ProfileNavigation',
  component: ProfileNavigation,
} as ComponentMeta<typeof ProfileNavigation>;

const Template: ComponentStory<typeof ProfileNavigation> = (args) => (
  <ProfileNavigation {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
