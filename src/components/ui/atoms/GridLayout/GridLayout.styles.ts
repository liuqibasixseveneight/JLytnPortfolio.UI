import styled from 'styled-components';

export type GridLayoutProps = {
  $columnCount?: number;
  $columnGap?: string;
  $rows?: string;
};

export const GridLayoutWrapper = styled.div<GridLayoutProps>`
  column-gap: ${(props) => props.$columnGap || 'clamp(2vw)'};
  display: grid;
  grid-template-columns: repeat(
    ${(props) => props.$columnCount || 12},
    minmax(0, 1fr)
  );
  grid-template-rows: ${(props) => props.$rows || 'repeat(3, auto)'};
`;

export type GridItemProps = {
  $gridColumn?: string;
  $gridRow?: string;
};

export const GridItem = styled.div<GridItemProps>`
  grid-column: ${(props) => props.$gridColumn || 'auto'};
  grid-row: ${(props) => props.$gridRow || 'auto'};
`;












