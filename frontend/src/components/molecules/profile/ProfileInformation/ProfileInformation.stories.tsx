import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { ProfileInformation } from '.';

export default {
  title: 'Molecules/Profile/ProfileInformation',
  component: ProfileInformation,
} as ComponentMeta<typeof ProfileInformation>;

const Template: ComponentStory<typeof ProfileInformation> = (args) => (
  <ProfileInformation {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
