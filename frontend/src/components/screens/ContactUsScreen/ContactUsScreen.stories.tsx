import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { ContactUsScreen } from '.';

export default {
  title: 'Screens/ContactUsScreen',
  component: ContactUsScreen,
} as ComponentMeta<typeof ContactUsScreen>;

const Template: ComponentStory<typeof ContactUsScreen> = (args) => (
  <ContactUsScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
