import styled from 'styled-components';

export const RollContentContainer = styled.div`
  align-items: center;
  cursor: pointer;
  display: inline-flex;
  justify-content: center;
  position: relative;
  vertical-align: middle;
`;

export const RollContentWrapper = styled.div`
  align-items: center;
  display: inline-flex;
  justify-content: center;
  overflow: hidden;
  position: relative;
  vertical-align: middle;
`;

export const RollContentLine = styled.div`
  align-items: center;
  display: inline-flex;
  justify-content: center;

  &:nth-child(2) {
    left: 0;
    position: absolute;
    top: 0;
  }
`;
