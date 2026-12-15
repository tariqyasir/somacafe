import React from 'react';

import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Link } from '@/components/atoms/common/Link';

import { Input } from './Input';

export default {
  title: 'Atoms/Forms/Input',
  component: Input,
} as ComponentMeta<typeof Input>;

const Template: ComponentStory<typeof Input> = (args) => <Input {...args} />;

export const Basic = Template.bind({});

Basic.args = {
  label: 'Label',
  isRequired: true,
  placeholder: 'Placeholder',
};

export const withSibling = Template.bind({});

withSibling.args = {
  label: 'With sibling',
  isRequired: true,
  placeholder: 'Placeholder',
  labelSibling: (
    <Link to="/" isLinkStyle>
      Hello
    </Link>
  ),
};

export const withPasswordType = Template.bind({});

withPasswordType.args = {
  label: 'Password',
  isRequired: true,
  type: 'password',
  placeholder: 'Enter your password',
};

export const withError = Template.bind({});

withError.args = {
  label: 'With error',
  error: 'Some validation error',
  placeholder: 'Enter your text',
};
