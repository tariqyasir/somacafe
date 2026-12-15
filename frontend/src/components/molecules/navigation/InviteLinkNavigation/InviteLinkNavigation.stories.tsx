import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { InviteLinkNavigation } from '.';

export default {
  title: 'Molecules/Navigation/InviteLinkNavigation',
  component: InviteLinkNavigation,
} as ComponentMeta<typeof InviteLinkNavigation>;

const Template: ComponentStory<typeof InviteLinkNavigation> = (args) => (
  <InviteLinkNavigation {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
