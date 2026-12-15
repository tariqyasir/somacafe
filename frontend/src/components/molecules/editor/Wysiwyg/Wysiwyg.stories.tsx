import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Wysiwyg } from '.';

export default {
  title: 'Molecules/Editor/Wysiwyg',
  component: Wysiwyg,
} as ComponentMeta<typeof Wysiwyg>;

const Template: ComponentStory<typeof Wysiwyg> = (args) => (
  <Wysiwyg {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  placeholder: 'AHAH',
};
