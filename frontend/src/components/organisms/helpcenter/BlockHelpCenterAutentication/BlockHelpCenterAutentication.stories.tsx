import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { BlockHelpCenterAutentication } from '.';

export default {
  title: 'Organisms/Helpcenter/BlockHelpCenterAutentication',
  component: BlockHelpCenterAutentication,
} as ComponentMeta<typeof BlockHelpCenterAutentication>;

const Template: ComponentStory<typeof BlockHelpCenterAutentication> = (
  args
) => <BlockHelpCenterAutentication {...args} />;

export const Basic = Template.bind({});

Basic.args = {};
