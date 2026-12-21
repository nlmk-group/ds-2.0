import React from 'react';

import { sizesMapping } from '@components/declaration';
import { Card } from '@components/index';
import { render, screen } from '@testing-library/react';

import { EIndicatorStatusMapping, EOrientationMapping } from './enums';

describe('src/components/Card', () => {
  test('It should render a Card', () => {
    const { container } = render(<Card>hello</Card>);
    const cardComponent = container.getElementsByTagName('div')[0];
    expect(cardComponent).toBeInTheDocument();
  });

  Object.values(EOrientationMapping).forEach((orientation: EOrientationMapping) => {
    test(`It should render a Card with ${orientation} orientation`, () => {
      render(<Card orientation={orientation}>hello</Card>);
      const card = screen.getByTestId('CARD_WRAPPER');
      expect(card).toHaveClass(`wrapper-${orientation}`);
      expect(card).not.toHaveClass(`indicator-${orientation}`);
    });
  });

  Object.values(sizesMapping).forEach((indicatorSize: sizesMapping) => {
    test(`It should render a Card's indicator with ${indicatorSize} size`, () => {
      render(
        <Card indicatorStatus={EIndicatorStatusMapping.success} indicatorSize={indicatorSize}>
          hello
        </Card>
      );
      expect(screen.getByTestId('CARD_WRAPPER').classList.contains(`indicator-${indicatorSize}`)).toBe(true);
    });
  });

  Object.values(EIndicatorStatusMapping).forEach((indicatorStatus: EIndicatorStatusMapping) => {
    test(`It should render a Card's indicator with ${indicatorStatus} status`, () => {
      render(<Card indicatorStatus={indicatorStatus}>hello</Card>);
      const card = screen.getByTestId('CARD_WRAPPER');
      if (indicatorStatus === EIndicatorStatusMapping.default) {
        expect(card.className).not.toContain('indicator-');
      } else {
        expect(card).toHaveClass('indicator-vertical', `indicator-${indicatorStatus}`);
      }
    });
  });

  test('It should render a Card with content', () => {
    render(
      <Card>
        <div data-testid="CONTENT">Hello</div>
      </Card>
    );
    expect(screen.getByTestId('CONTENT')).toBeInTheDocument();
  });
});
