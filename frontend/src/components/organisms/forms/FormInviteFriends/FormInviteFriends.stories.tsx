import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { FormInviteFriends } from '.';

export default {
  title: 'Organisms/Forms/FormInviteFriends',
  component: FormInviteFriends,
} as ComponentMeta<typeof FormInviteFriends>;

const Template: ComponentStory<typeof FormInviteFriends> = (args) => (
  <FormInviteFriends {...args} />
);

export const Basic = Template.bind({});

Basic.args = {};
