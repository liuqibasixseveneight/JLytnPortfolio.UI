import { GridLayoutWrapper, GridItem } from './GridLayout.styles';

export type GridLayoutProps = {
  children: React.ReactNode;
  columnCount?: number;
  columnGap?: string;
  rows?: string;
};

export const GridLayout = ({
  children,
  columnCount = 12,
  columnGap = 'clamp(2vw)',
  rows = 'repeat(3, auto)',
}: GridLayoutProps) => {
  return (
    <GridLayoutWrapper
      $columnCount={columnCount}
      $columnGap={columnGap}
      $rows={rows}
    >
      {children}
    </GridLayoutWrapper>
  );
};

export { GridItem };











