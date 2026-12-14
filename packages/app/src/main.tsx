import { render } from 'solid-js/web';
import { AccountsRoot } from './account/index.js';
import { AppRoot } from './ui/AppRoot.jsx';

const container = document.getElementById('app');
if (!container) throw new Error('Root element #app not found');

/**
 * The accounts provider is the one place a client is opened: it keeps one per signed-in account of this
 * browser and registers this app's definition into each. It is deliberately not awaited before the first
 * paint: a reader who cannot reach the server should still get the app.
 */
render(
  () => (
    <AccountsRoot>
      <AppRoot />
    </AccountsRoot>
  ),
  container,
);
