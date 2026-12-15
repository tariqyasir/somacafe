import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { BlockHelpCenterMessaging } from '.';

export default {
  title: 'Organisms/Helpcenter/BlockHelpCenterMessaging',
  component: BlockHelpCenterMessaging,
} as ComponentMeta<typeof BlockHelpCenterMessaging>;

const Template: ComponentStory<typeof BlockHelpCenterMessaging> = (args) => (
  <BlockHelpCenterMessaging {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
