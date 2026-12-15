import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { BlockHelpCenterProfile } from '.';

export default {
  title: 'Organisms/Helpcenter/BlockHelpCenterProfile',
  component: BlockHelpCenterProfile,
} as ComponentMeta<typeof BlockHelpCenterProfile>;

const Template: ComponentStory<typeof BlockHelpCenterProfile> = (args) => (
  <BlockHelpCenterProfile {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
