import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { BlockCaliforniaPrivacyPolicy } from '.';

export default {
  title: 'Organisms/Blocks/BlockCaliforniaPrivacyPolicy',
  component: BlockCaliforniaPrivacyPolicy,
} as ComponentMeta<typeof BlockCaliforniaPrivacyPolicy>;

const Template: ComponentStory<typeof BlockCaliforniaPrivacyPolicy> = (
  args
) => <BlockCaliforniaPrivacyPolicy {...args} />;

export const Basic = Template.bind({});

Basic.args = {};
