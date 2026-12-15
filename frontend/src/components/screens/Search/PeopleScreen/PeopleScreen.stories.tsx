import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { PeopleScreen } from '.';

export default {
  title: 'Screens/Search/PeopleScreen',
  component: PeopleScreen,
} as ComponentMeta<typeof PeopleScreen>;

const Template: ComponentStory<typeof PeopleScreen> = (args) => (
  <PeopleScreen {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
