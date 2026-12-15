import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { CMSLastUpdated } from '.';

export default {
  title: 'Organisms/Common/CMSLastUpdated',
  component: CMSLastUpdated,
} as ComponentMeta<typeof CMSLastUpdated>;

const Template: ComponentStory<typeof CMSLastUpdated> = (args) => (
  <CMSLastUpdated {...args} />
);

export const Basic = Template.bind({});

Basic.args = {
  children: 'CMSLastUpdated',
};
