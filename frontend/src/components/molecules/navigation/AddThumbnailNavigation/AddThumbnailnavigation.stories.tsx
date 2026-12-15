import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { AddThumbnailNavigation } from '.';

export default {
  title: 'Molecules/Navigation/AddThumbnailNavigation',
  component: AddThumbnailNavigation,
} as ComponentMeta<typeof AddThumbnailNavigation>;

const Template: ComponentStory<typeof AddThumbnailNavigation> = (args) => (
  <AddThumbnailNavigation {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
