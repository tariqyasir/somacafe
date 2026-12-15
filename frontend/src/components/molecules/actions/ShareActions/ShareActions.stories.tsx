import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { ShareActions } from '.';

export default {
  title: 'Molecules/Actions/ShareActions',
  component: ShareActions,
} as ComponentMeta<typeof ShareActions>;

const Template: ComponentStory<typeof ShareActions> = (args) => (
  <ShareActions {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
