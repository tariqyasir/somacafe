import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { ProfileHeader } from '.';

export default {
  title: 'Molecules/Profile/ProfileHeader',
  component: ProfileHeader,
} as ComponentMeta<typeof ProfileHeader>;

const Template: ComponentStory<typeof ProfileHeader> = (args) => (
  <ProfileHeader {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  id: '1234',
};
