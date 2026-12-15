import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { StreamingInfoModal } from '.';

export default {
  title: 'Organisms/Studio/StreamingInfoModal',
  component: StreamingInfoModal,
} as ComponentMeta<typeof StreamingInfoModal>;

const Template: ComponentStory<typeof StreamingInfoModal> = (args) => (
  <StreamingInfoModal {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
