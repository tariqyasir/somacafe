import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { BlockTermsOfService } from '.';

export default {
  title: 'Organisms/Blocks/BlockTermsOfService',
  component: BlockTermsOfService,
} as ComponentMeta<typeof BlockTermsOfService>;

const Template: ComponentStory<typeof BlockTermsOfService> = (args) => (
  <BlockTermsOfService {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
