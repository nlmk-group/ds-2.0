import { ADDON_ID as BACKGROUNDS_ADDON_ID } from 'storybook/backgrounds';
import { addons, types } from 'storybook/manager-api';

// Показываем выбор фона и сетку только в режиме историй, без страниц Docs.
addons.register('nlmk/backgrounds-story-only', () => {
  const tool = addons.getElements(types.TOOL)[BACKGROUNDS_ADDON_ID];
  if (!tool) return;

  addons.add(BACKGROUNDS_ADDON_ID, {
    ...tool,
    match: ({ viewMode, tabId }) => viewMode === 'story' && !tabId
  });
});
