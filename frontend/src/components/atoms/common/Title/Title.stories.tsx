import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Title } from '.';

export default {
  title: 'Atoms/Common/Title',
  component: Title,
} as ComponentMeta<typeof Title>;

const Template: ComponentStory<typeof Title> = (args) => <Title {...args} />;

export const Basic = Template.bind({});

Basic.args = {
  children: 'Title',
};
