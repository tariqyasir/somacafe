import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { BlockHelpCenterNotifications } from '.';

export default {
  title: 'Organisms/Helpcenter/BlockHelpCenterNotifications',
  component: BlockHelpCenterNotifications,
} as ComponentMeta<typeof BlockHelpCenterNotifications>;

const Template: ComponentStory<typeof BlockHelpCenterNotifications> = (
  args
) => <BlockHelpCenterNotifications {...args} />;

export const Basic = Template.bind({});

Basic.args = {};
