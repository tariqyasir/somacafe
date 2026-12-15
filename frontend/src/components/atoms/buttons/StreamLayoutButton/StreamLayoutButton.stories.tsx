import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { StreamLayoutButton } from '.';

export default {
  title: 'Atoms/Buttons/ButtonUpload',
  component: StreamLayoutButton,
} as ComponentMeta<typeof StreamLayoutButton>;

const Template: ComponentStory<typeof StreamLayoutButton> = (args) => (
  <StreamLayoutButton {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
