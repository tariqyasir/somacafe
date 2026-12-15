import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { BlockHelpCenterPosting } from '.';

export default {
  title: 'Organisms/Helpcenter/BlockHelpCenterPosting',
  component: BlockHelpCenterPosting,
} as ComponentMeta<typeof BlockHelpCenterPosting>;

const Template: ComponentStory<typeof BlockHelpCenterPosting> = (args) => (
  <BlockHelpCenterPosting {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
