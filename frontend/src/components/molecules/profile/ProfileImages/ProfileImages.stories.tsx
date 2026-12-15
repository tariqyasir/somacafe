import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { ProfileImages } from '.';

export default {
  title: 'Molecules/Profile/ProfileImages',
  component: ProfileImages,
} as ComponentMeta<typeof ProfileImages>;

const Template: ComponentStory<typeof ProfileImages> = (args) => (
  <ProfileImages {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
