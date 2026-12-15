import { useRef, useEffect } from 'react';

export const useClickOut = (cb: any, reference1?: any, reference2?: any) => {
  const ref = useRef<any>(null);
  useEffect(() => {
    const clickOut = (e: any) => {
      if (
        !ref.current?.contains(e.target) &&
        !reference1?.contains(e.target) &&
        !reference2?.contains(e.target)
      ) {
        cb(e);
      }
    };
    window.addEventListener('click', clickOut);
    return () => {
      window.removeEventListener('click', clickOut);
    };
  }, [cb]);
  return ref;
};
