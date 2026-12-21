import { useCallback, useRef } from 'react';

/** React 18 пропускает булевый inert в JSX. Сохраняем ref для CSSTransition и обновляем атрибут до переноса фокуса. */
export const useInertRef = (inert = false) => {
  const nodeRef = useRef<HTMLDivElement | null>(null);
  const ref = useCallback(
    (node: HTMLDivElement | null) => {
      nodeRef.current = node;
      node?.toggleAttribute('inert', inert);
    },
    [inert]
  );

  return { nodeRef, ref };
};
