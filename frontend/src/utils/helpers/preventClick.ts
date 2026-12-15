export function stopPrevent(e: any, cb?: any) {
  e.stopPropagation();
  e.preventDefault();

  if (cb) {
    cb(e);
  }
}

export function preventClick(e: any, cb?: any) {
  e.preventDefault();

  if (cb) {
    cb(e);
  }
}
