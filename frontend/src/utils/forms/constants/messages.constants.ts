export const MESSAGE_ADDRESS = 'Please enter a valid address';
export const MESSAGE_NICKNAME = 'Please enter a valid nickname';
export const MESSAGE_BUSINESS = 'Please enter a valid business name';
export const MESSAGE_FIRSTNAME = 'Please enter a valid name';
export const MESSAGE_EMAIL = 'Please enter a valid email address';
export const MESSAGE_REQUIRED = 'This field is required';
export const MESSAGE_PASSWORD = 'Must be more than 8 characters.';
export const MESSAGE_PASSWORD_CONFIRM = 'Passwords do not match.';
export const MESSAGE_PHONE = 'Mobile number is not valid';
export const MESSAGE_SPACE = 'Cannot include leading and trailing spaces';
export const MESSAGE_CITY = 'Please enter a valid city';
export const MESSAGE_SUBURB = 'Please enter a valid suburb';
export const MESSAGE_TAGUSING = 'Cannot include < and >';
export const MESSAGE_PASSWORD_LEADING =
  'Password cannot begin or end with a space';
export const MESSAGE_EXTRA_SPACES = 'Please remove extra spaces';
export const MESSAGE_MIN_LENGTH = (
  length: number,
  type: string = 'characters'
) => `Min length ${length} ${type}`;
export const MESSAGE_MAX_LENGTH = (
  length: number,
  type: string = 'characters'
) => `Max length ${length} ${type}`;
export const MESSAGE_EXACT_LENGTH = (length: number, type = 'characters') =>
  `Should be exactly ${length} ${type}`;
