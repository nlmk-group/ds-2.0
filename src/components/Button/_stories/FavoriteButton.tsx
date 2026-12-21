import React, { useState } from 'react';

import { Button, IconStarFilled24, IconStarOutlined24 } from './exampleComponents';

export default function FavoriteButton() {
  const [favorite, setFavorite] = useState(false);
  return (
    <Button
      type="button"
      variant="secondary"
      aria-label="В избранном"
      aria-pressed={favorite}
      iconButton={favorite ? <IconStarFilled24 /> : <IconStarOutlined24 />}
      onClick={() => setFavorite(previous => !previous)}
    />
  );
}
