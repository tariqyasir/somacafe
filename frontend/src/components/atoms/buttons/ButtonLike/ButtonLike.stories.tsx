import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { ButtonLike } from '.';

export default {
  title: 'Atoms/Buttons/ButtonLike',
  component: ButtonLike,
} as ComponentMeta<typeof ButtonLike>;

const Template: ComponentStory<typeof ButtonLike> = (args) => (
  <ButtonLike {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
