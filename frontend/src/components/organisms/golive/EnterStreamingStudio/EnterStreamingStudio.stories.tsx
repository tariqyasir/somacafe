import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { EnterStreamingStudio } from '.';

export default {
  title: 'Organisms/Golive/EnterStreamingStudio',
  component: EnterStreamingStudio,
} as ComponentMeta<typeof EnterStreamingStudio>;

const Template: ComponentStory<typeof EnterStreamingStudio> = (args) => (
  <EnterStreamingStudio {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
