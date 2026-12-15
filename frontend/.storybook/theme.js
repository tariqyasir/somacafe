import { create } from '@storybook/theming';
import logo from './public/logo-dark.png';

export default create({
  base: 'light',
  brandTitle: 'Soma Cafe',
  brandUrl: 'https://soma.cafe',
  brandImage: `/${logo}`,
});