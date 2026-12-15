import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { ButtonUpload } from '.';

export default {
  title: 'Atoms/Buttons/ButtonUpload',
  component: ButtonUpload,
} as ComponentMeta<typeof ButtonUpload>;

const Template: ComponentStory<typeof ButtonUpload> = (args) => (
  <ButtonUpload {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
