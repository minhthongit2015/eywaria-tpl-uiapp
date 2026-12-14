import type { Component } from 'solid-js';
import { Route, Router } from '@solidjs/router';
import { AppProvider } from '@eywaria-libs/ui-prebuilt/infrastructure';
import { AccountPagesRoute } from '@eywaria-libs/ui-integrations/account-menu';
import { AccountRouterRoot } from '../account/index.js';
import { AppScreen } from './AppScreen.jsx';

/**
 * The theme and the two places this app has: the screen at `/`, and the shared account pages under
 * `/account/*` (sign-in, register, forgot and reset password, verify email, confirm email change, profile,
 * provider return), which draw their own full-page layout in this theme. A mailed link or a provider
 * return lands here, on the app, never on a not-found page.
 *
 * The router exists for the account pages alone; the screen itself is still one view with no shell.
 *
 * The router's `root` (`AccountRouterRoot`) tells the account mount where the router is, on every route.
 */
export const AppRoot: Component = () => (
  <AppProvider colorMode="system">
    <Router root={AccountRouterRoot}>
      <Route path="/" component={AppScreen} />
      <Route path="/account/*" component={AccountPagesRoute} />
    </Router>
  </AppProvider>
);
