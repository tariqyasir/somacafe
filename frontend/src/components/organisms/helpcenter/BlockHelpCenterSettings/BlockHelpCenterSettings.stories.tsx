import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { BlockHelpCenterSettings } from '.';

export default {
  title: 'Organisms/Helpcenter/BlockHelpCenterSettings',
  component: BlockHelpCenterSettings,
} as ComponentMeta<typeof BlockHelpCenterSettings>;

const Template: ComponentStory<typeof BlockHelpCenterSettings> = (args) => (
  <BlockHelpCenterSettings {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
