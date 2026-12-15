import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { InviteGuestNavigation } from '.';

export default {
  title: 'Molecules/Navigation/InviteGuestNavigation',
  component: InviteGuestNavigation,
} as ComponentMeta<typeof InviteGuestNavigation>;

const Template: ComponentStory<typeof InviteGuestNavigation> = (args) => (
  <InviteGuestNavigation {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
