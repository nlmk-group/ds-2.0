import React from 'react';

import { mockMatchMedia } from '@components/declaration/mocks/matchMediaMock';
import { Tabs } from '@components/index';
import { act, fireEvent, render } from '@testing-library/react';

import { ETabsOrientation, ETabsTabPosition } from './enums';

class ResizeObserverMock {
  observe = jest.fn();
  unobserve = jest.fn();
  disconnect = jest.fn();
}

(global as unknown as { ResizeObserver: typeof ResizeObserverMock }).ResizeObserver = ResizeObserverMock;

describe('src/components/Tabs', () => {
  test('switches vertical tabs to horizontal on compact viewports and uses horizontal keyboard navigation', () => {
    const viewport = mockMatchMedia(false);
    const { getByRole, container } = render(
      <Tabs orientation={ETabsOrientation.vertical} maxTabWidth={180}>
        <Tabs.Tab label="Tab 1" active />
        <Tabs.Tab label="Tab 2" />
      </Tabs>
    );
    const tablist = getByRole('tablist');
    const tabs = Array.from(tablist.querySelectorAll<HTMLElement>('[role="tab"]'));

    expect(tablist).toHaveAttribute('aria-orientation', ETabsOrientation.vertical);
    act(() => viewport.setMatches(true));
    expect(tablist).toHaveAttribute('aria-orientation', ETabsOrientation.horizontal);
    expect(container.firstElementChild).toHaveClass('tabs-container--responsive-vertical');
    expect((container.firstElementChild as HTMLElement).style.getPropertyValue('--tabs-max-tab-width')).toBe('');

    tabs[0].focus();
    fireEvent.keyDown(tabs[0], { key: 'ArrowRight' });
    expect(tabs[1]).toHaveFocus();
  });

  test('keeps vertical layout and maxTabWidth on desktop', () => {
    mockMatchMedia(false);
    const { getByRole, container } = render(
      <Tabs orientation={ETabsOrientation.vertical} maxTabWidth={180}>
        <Tabs.Tab label="Long tab label" active />
      </Tabs>
    );

    expect(getByRole('tablist')).toHaveAttribute('aria-orientation', ETabsOrientation.vertical);
    expect(container.firstElementChild).toHaveClass('tabs-container--vertical');
    expect((container.firstElementChild as HTMLElement).style.getPropertyValue('--tabs-max-tab-width')).toBe('180px');
  });

  test('It should render an Tabs', () => {
    const { container } = render(
      <Tabs>
        <Tabs.Tab label="Hello World!" />
      </Tabs>
    );
    const tabsComponent = container.getElementsByTagName('div')[0];
    expect(tabsComponent).toBeInTheDocument();
  });

  test('It should render vertical Tabs', () => {
    const { container } = render(
      <Tabs orientation={ETabsOrientation.vertical}>
        <Tabs.Tab label="Tab 1" />
        <Tabs.Tab label="Tab 2" />
      </Tabs>
    );
    const tabsContainer = container.getElementsByTagName('div')[0];
    expect(tabsContainer).toBeInTheDocument();
    expect(tabsContainer.className).toContain('vertical');
  });

  test('It should render vertical Tabs with right position', () => {
    const { container } = render(
      <Tabs orientation={ETabsOrientation.vertical} tabPosition={ETabsTabPosition.right}>
        <Tabs.Tab label="Tab 1" />
        <Tabs.Tab label="Tab 2" />
      </Tabs>
    );
    const tabsContainer = container.getElementsByTagName('div')[0];
    expect(tabsContainer.className).toContain('position-right');
  });

  test('Vertical tabs (left) use right-side indicator automatically', () => {
    const { container } = render(
      <Tabs orientation={ETabsOrientation.vertical} tabPosition={ETabsTabPosition.left}>
        <Tabs.Tab label="Tab 1" active />
      </Tabs>
    );
    const activeTab = container.querySelector('[data-ui-tab]');
    expect(activeTab?.className).toContain('indicator--right');
    expect(activeTab?.className).not.toContain('indicator--bottom');
  });

  test('Vertical tabs (right) use left-side indicator automatically', () => {
    const { container } = render(
      <Tabs orientation={ETabsOrientation.vertical} tabPosition={ETabsTabPosition.right}>
        <Tabs.Tab label="Tab 1" active />
      </Tabs>
    );
    const activeTab = container.querySelector('[data-ui-tab]');
    expect(activeTab?.className).toContain('indicator--left');
    expect(activeTab?.className).not.toContain('indicator--bottom');
  });

  test('It should render vertical Tabs with maxTabWidth', () => {
    const { container } = render(
      <Tabs orientation={ETabsOrientation.vertical} maxTabWidth={300}>
        <Tabs.Tab label="Tab 1" />
      </Tabs>
    );
    const tabsContainer = container.getElementsByTagName('div')[0];
    expect(tabsContainer.style.getPropertyValue('--tabs-max-tab-width')).toBe('300px');
  });

  test('Horizontal tabs should work without orientation prop (backwards compatible)', () => {
    const { container } = render(
      <Tabs scrollable>
        <Tabs.Tab label="Tab 1" />
        <Tabs.Tab label="Tab 2" />
      </Tabs>
    );
    const tabsContainer = container.getElementsByTagName('div')[0];
    expect(tabsContainer.className).not.toContain('vertical');
  });
});
