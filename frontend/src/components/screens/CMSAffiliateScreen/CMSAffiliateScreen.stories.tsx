import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { CMSAffiliateScreen } from '.';

export default {
  title: 'Screens/CMSAffiliateScreen',
  component: CMSAffiliateScreen,
} as ComponentMeta<typeof CMSAffiliateScreen>;

const Template: ComponentStory<typeof CMSAffiliateScreen> = (args) => (
  <CMSAffiliateScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
