import React from 'react';

import { ComponentMeta } from '@storybook/react';

import { Carousel } from '.';

export default {
  title: 'Molecules/Common/Carousel',
  component: Carousel,
} as ComponentMeta<typeof Carousel>;

export const Basic = (args: any) => (
  <Carousel {...args}>
    <img src="/assets/images/background/background.jpg" alt="image" />
    <img src="/assets/images/default/banner.jpg" alt="image" />
    <img src="/assets/images/background/mobile_bg.jpg" alt="image" />
  </Carousel>
);
