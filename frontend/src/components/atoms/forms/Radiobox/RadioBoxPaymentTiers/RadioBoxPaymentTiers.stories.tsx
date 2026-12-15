import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { RadioBoxPaymentTiers } from '.';

export default {
  title: 'Atoms/Forms/Radiobox/RadioBoxPaymentTiers',
  component: RadioBoxPaymentTiers,
} as ComponentMeta<typeof RadioBoxPaymentTiers>;

const Template: ComponentStory<typeof RadioBoxPaymentTiers> = (args) => (
  <RadioBoxPaymentTiers {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
