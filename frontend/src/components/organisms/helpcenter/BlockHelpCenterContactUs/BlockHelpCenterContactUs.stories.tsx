import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { BlockHelpCenterContactUs } from '.';

export default {
  title: 'Organisms/Helpcenter/BlockHelpCenterContactUs',
  component: BlockHelpCenterContactUs,
} as ComponentMeta<typeof BlockHelpCenterContactUs>;

const Template: ComponentStory<typeof BlockHelpCenterContactUs> = (args) => (
  <BlockHelpCenterContactUs {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
