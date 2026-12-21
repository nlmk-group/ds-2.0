import React, { ComponentType, useEffect, useState } from 'react';

import PreviewSkeleton from './PreviewSkeleton';

// При первом открытии React.lazy внутри Suspense удерживает уже показанный скелетон
// около 300 мс. Для примеров без входных параметров показываем модуль сразу после импорта.
export function loadExample(load: () => Promise<{ default: ComponentType }>, kind: 'table' | 'component') {
  let cached: ComponentType | undefined;

  return function Example() {
    const [Component, setComponent] = useState(() => cached);
    const [error, setError] = useState<Error>();

    useEffect(() => {
      if (Component) return;
      let active = true;
      load().then(
        module => {
          cached = module.default;
          if (active) setComponent(() => module.default);
        },
        reason => {
          if (active) setError(reason);
        }
      );
      return () => {
        active = false;
      };
    }, [Component]);

    if (error) throw error;
    return Component ? <Component /> : <PreviewSkeleton kind={kind} />;
  };
}
