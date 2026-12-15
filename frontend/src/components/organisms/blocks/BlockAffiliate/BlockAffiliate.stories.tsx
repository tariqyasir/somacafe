import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { BlockAffiliate } from '.';

export default {
  title: 'Organisms/Blocks/BlockAffiliate',
  component: BlockAffiliate,
} as ComponentMeta<typeof BlockAffiliate>;

const Template: ComponentStory<typeof BlockAffiliate> = (args) => (
  <BlockAffiliate {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
