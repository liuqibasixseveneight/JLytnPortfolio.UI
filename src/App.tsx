import { withLenis } from './components/hocs';
import { Home } from './components/pages';

const AppComponent = () => {
  return <Home />;
};

export const App = withLenis(AppComponent);
