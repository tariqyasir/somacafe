import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { MultistreamButton } from '.';

export default {
  title: 'Atoms/Buttons/ButtonUpload',
  component: MultistreamButton,
} as ComponentMeta<typeof MultistreamButton>;

const Template: ComponentStory<typeof MultistreamButton> = (args) => (
  <MultistreamButton {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
