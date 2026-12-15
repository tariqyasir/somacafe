import { RefObject } from 'react';

export const focusInput = (ref: RefObject<HTMLInputElement>) => {
  // create invisible dummy input to receive the focus first
  const fakeInput = document.createElement('input');
  fakeInput.setAttribute('type', 'text');
  fakeInput.style.position = 'absolute';
  fakeInput.style.opacity = '0';
  fakeInput.style.height = '0px';
  fakeInput.style.fontSize = '16px'; // disable auto zoom

  // you may need to append to another element depending on the browser's auto
  // zoom/scroll behavior
  document.body.prepend(fakeInput);

  // focus so that subsequent async focus will work
  fakeInput.focus();

  setTimeout(() => {
    // now we can focus on the target input
    ref.current?.focus();

    // cleanup
    fakeInput.remove();
  }, 100);
};
