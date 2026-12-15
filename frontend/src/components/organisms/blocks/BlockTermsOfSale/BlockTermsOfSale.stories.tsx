import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { BlockTermsOfSale } from '.';

export default {
  title: 'Organisms/Blocks/BlockTermsOfSale',
  component: BlockTermsOfSale,
} as ComponentMeta<typeof BlockTermsOfSale>;

const Template: ComponentStory<typeof BlockTermsOfSale> = (args) => (
  <BlockTermsOfSale {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
