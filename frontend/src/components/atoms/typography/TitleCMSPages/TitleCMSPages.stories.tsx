import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { TitleCMSPages } from '.';

export default {
  title: 'Atoms/Typography/TitleCMSPages',
  component: TitleCMSPages,
} as ComponentMeta<typeof TitleCMSPages>;

const Template: ComponentStory<typeof TitleCMSPages> = (args) => (
  <TitleCMSPages {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
