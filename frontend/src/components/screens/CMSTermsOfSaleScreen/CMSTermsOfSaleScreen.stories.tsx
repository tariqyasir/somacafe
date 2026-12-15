import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { CMSTermsOfSaleScreen } from '.';

export default {
  title: 'Screens/CMSTermsOfSaleScreen',
  component: CMSTermsOfSaleScreen,
} as ComponentMeta<typeof CMSTermsOfSaleScreen>;

const Template: ComponentStory<typeof CMSTermsOfSaleScreen> = (args) => (
  <CMSTermsOfSaleScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
