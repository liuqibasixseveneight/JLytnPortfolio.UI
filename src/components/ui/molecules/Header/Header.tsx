import { Button, Logo, MenuButton } from '../../atoms';
import { HeaderWrapper, Tagline } from './Header.styles';

export const Header = () => {
  return (
    <HeaderWrapper>
      <Logo />
      <Tagline>Creating frontends with purpose and personality.</Tagline>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <Button text='Contact' variant='outline' />
        <MenuButton />
      </div>
    </HeaderWrapper>
  );
};

