import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { BlockHelpCenterStreaming } from '.';

export default {
  title: 'Organisms/Helpcenter/BlockHelpCenterStreaming',
  component: BlockHelpCenterStreaming,
} as ComponentMeta<typeof BlockHelpCenterStreaming>;

const Template: ComponentStory<typeof BlockHelpCenterStreaming> = (args) => (
  <BlockHelpCenterStreaming {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
