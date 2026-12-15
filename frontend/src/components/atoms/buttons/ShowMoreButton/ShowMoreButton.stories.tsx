import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { ShowMoreButton } from '.';

export default {
  title: 'Atoms/Buttons/ShowMoreButton',
  component: ShowMoreButton,
} as ComponentMeta<typeof ShowMoreButton>;

const Template: ComponentStory<typeof ShowMoreButton> = (args) => (
  <ShowMoreButton {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
