import { createSignal, onCleanup, onMount, type Component } from 'solid-js';
import { Button, Card, CardContent, Container, Stack, Typography } from '@eywaria-libs/ui-library';
import { ColorModeAction } from '@eywaria-libs/ui-prebuilt/infrastructure';
import { PageHeader, PageStack } from '@eywaria-libs/ui-prebuilt/patterns';
import { eywariaTplUiappCoreAPI } from '@eywaria-tpl-uiapp/core';
import { AccountEntry } from '../account/index.js';

/**
 * The whole screen.
 *
 * This is the smallest UI-bearing Eywarian shape there is: one view, no shell. What it does *not* do is
 * own a theme toggle, a button, or a card of its own — appearance is `AppProvider` (in `AppRoot`) plus
 * `ColorModeAction`, and every control is a public `@eywaria-libs/ui-library` export. A local
 * reimplementation of any of those is a duplicate owner from the moment it exists.
 *
 * The header's account entry is the one door to the account pages: the account menu (Profile, Sign out,
 * Switch, Add account) for someone with an account in this browser, a Sign in link for everyone else. The
 * screen works the same with no account and no server.
 */
export const AppScreen: Component = () => {
  const [count, setCount] = createSignal(eywariaTplUiappCoreAPI.getCount());

  onMount(() => {
    onCleanup(eywariaTplUiappCoreAPI.subscribe(setCount));
    eywariaTplUiappCoreAPI.markMounted();
  });

  return (
    <Container maxWidth="sm" sx={{ py: 6 }}>
      <PageStack>
        <PageHeader
          title="Web UI App"
          description="The smallest Eywarian browser app: one screen, one core API, no shell."
          actions={
            <>
              <AccountEntry />
              <ColorModeAction />
            </>
          }
        />

        <Card variant="outlined">
          <CardContent>
            <Stack spacing={2} alignItems="center">
              <Typography variant="h3" aria-live="polite">
                {count()}
              </Typography>
              <Stack direction="row" spacing={1}>
                <Button
                  variant="outlined"
                  aria-label="Decrease count"
                  onClick={() => eywariaTplUiappCoreAPI.decrement()}
                >
                  −
                </Button>
                <Button variant="text" onClick={() => eywariaTplUiappCoreAPI.reset()}>
                  Reset
                </Button>
                <Button
                  variant="contained"
                  aria-label="Increase count"
                  onClick={() => eywariaTplUiappCoreAPI.increment()}
                >
                  +
                </Button>
              </Stack>
              <Typography variant="body2" color="textSecondary">
                The count lives in <code>@eywaria-tpl-uiapp/core</code>, so the Eywaria server reads
                and changes the same number this screen shows.
              </Typography>
            </Stack>
          </CardContent>
        </Card>
      </PageStack>
    </Container>
  );
};
