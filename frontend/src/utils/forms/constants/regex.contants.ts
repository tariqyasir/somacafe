export const NAME_REGEX = /^[ ',.A-Za-z\u00E0-\u00FC\--]+$/;
export const EMAIL_REGEX = /^[\w+.-]+@[\dA-Za-z-]+\.[\d.A-Za-z-]+$/;
export const ADDRESS_REGEX = /^[\d\s'()./A-Z\\a-z-]+$/;
export const NICKNAME_REGEX = /^[\d\s'()./A-Z\\a-z]+$/;
export const NOTAG_REGEX = new RegExp(/[<>]/);
