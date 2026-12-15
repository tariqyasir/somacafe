import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { ButtonViewReplies } from '.';

export default {
  title: 'Atoms/Buttons/ButtonViewReplies',
  component: ButtonViewReplies,
} as ComponentMeta<typeof ButtonViewReplies>;

const Template: ComponentStory<typeof ButtonViewReplies> = (args) => (
  <ButtonViewReplies {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'ButtonViewReplies',
};
