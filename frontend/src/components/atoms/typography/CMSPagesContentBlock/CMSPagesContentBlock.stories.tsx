import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { CMSPagesContentBlock } from '.';

export default {
  title: 'Atoms/Typography/CMSPagesContentBlock',
  component: CMSPagesContentBlock,
} as ComponentMeta<typeof CMSPagesContentBlock>;

const Template: ComponentStory<typeof CMSPagesContentBlock> = (args) => (
  <CMSPagesContentBlock {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'CMSPagesContentBlock',
};
