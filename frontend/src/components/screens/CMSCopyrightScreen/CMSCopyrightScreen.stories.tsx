import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { CMSCopyrightScreen } from '.';

export default {
  title: 'Screens/CMSCopyrightScreen',
  component: CMSCopyrightScreen,
} as ComponentMeta<typeof CMSCopyrightScreen>;

const Template: ComponentStory<typeof CMSCopyrightScreen> = (args) => (
  <CMSCopyrightScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
