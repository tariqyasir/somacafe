import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { CMSParagraph } from '.';

export default {
  title: 'Atoms/Typography/CMSParagraph',
  component: CMSParagraph,
} as ComponentMeta<typeof CMSParagraph>;

const Template: ComponentStory<typeof CMSParagraph> = (args) => (
  <CMSParagraph {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'CMSParagraph',
};
