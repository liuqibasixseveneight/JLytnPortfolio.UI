import styled, { css } from 'styled-components';

import type { WithGridOptions } from './types';

export const getGridStyles = (options: WithGridOptions = {}) => {
  const {
    columnCount = 12,
    columnGap = 'clamp(2vw)',
    rows = 'repeat(3, auto)',
  } = options;

  return css`
    column-gap: ${columnGap};
    display: grid;
    grid-template-columns: repeat(${columnCount}, minmax(0, 1fr));
    grid-template-rows: ${rows};
  `;
};

export const withGrid = <T extends object>(
  Component: React.ComponentType<T>,
  options: WithGridOptions = {}
) => {
  const GridWrapper = styled(Component)`
    ${getGridStyles(options)}
  `;

  GridWrapper.displayName = `withGrid(${
    Component.displayName || Component.name || 'Component'
  })`;

  return GridWrapper;
};
