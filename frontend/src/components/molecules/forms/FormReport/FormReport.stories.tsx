import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { FormReport } from '.';

export default {
  title: 'Molecules/Forms/FormReport',
  component: FormReport,
} as ComponentMeta<typeof FormReport>;

const Template: ComponentStory<typeof FormReport> = (args) => (
  <FormReport {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
