import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { MessageError } from '.';

export default {
  title: 'Atoms/Common/MessageError',
  component: MessageError,
} as ComponentMeta<typeof MessageError>;

const Template: ComponentStory<typeof MessageError> = (args) => (
  <MessageError {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'MessageError',
};
