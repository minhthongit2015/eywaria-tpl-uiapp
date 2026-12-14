# Web UI App Template

The **smallest UI-bearing Eywarian**: one screen, no shell, and a router only for the shared account
pages — scaffolded as a five-package workspace.

```
pnpm install
pnpm dev        # http://localhost:4220
pnpm typecheck && pnpm lint && pnpm format:check && pnpm test && pnpm build
```

## Where this variant sits

| Template | Frame | Reach for it when |
| --- | --- | --- |
| `web/ui-app/default` (this one) | `AppProvider` and one screen | The product is a single view |
| `web/spa/default` | `createAppComposite` responsive shell | There are several destinations |
| `web/spa/dashboard` | `createAppComposite` dashboard shell | It is a console read on a wide screen all day |

## The one structural decision

**Generic UI has exactly one owner, and it is not this template.** Appearance is `AppProvider` plus
`ColorModeAction`; the controls, the card, and the typography are public
`@eywaria-libs/ui-library` exports. There is no local stylesheet and no local widget package: a
hand-written button or theme toggle is a duplicate owner from the moment it exists, and it forks the
tokens, accessibility, and fixes that the shared system maintains once for every app.

The second half of the shape: **the state is not in the component.** The counter lives in
`UIAppCoreService` in `packages/core`, exposed through the single `eywariaTplUiappCoreAPI` instance, and the
Eywarian API exposes that same instance under its `core` branch. A server-driven increment and a
clicked one change the same number.

## Packages

| Package | Owns |
| --- | --- |
| `app` | Vite entry and the one SolidJS screen |
| `core` | UI-free state and the single exported `eywariaTplUiappCoreAPI` instance |
| `eywarian` | `defineEywarian`, the materialized API the Eywaria server reaches, and this app’s handle on the ecosystem (agents, brains, tools, peers) |
| `client` | Eywaria transport, connection lifecycle, and definition registration |
| `test` | Every test in the workspace; no production package ships its own |

Linting and formatting are owned once at the root — `eslint .` and `prettier` run over the whole
workspace from `eslint.config.mjs` / `.prettierrc`, so no package carries its own copy of either
config or its devDependencies. Only `build`, `typecheck`, and `test` fan out per package.

## Growing past one screen

The router in `AppRoot` carries two routes only: the screen, and the shared account pages under
`/account/*`. Add a second destination by moving to `createAppComposite` from
`@eywaria-libs/ui-prebuilt/infrastructure` (see `web/spa/default`), not by growing that router by
hand. The composite is what already owns the navigation, the active state, the breadcrumb, the
appearance switch, and the catch-all route, and `web/spa/default` mounts the same account pages in it.

## Accounts

Several accounts can be signed in at once, through the shared account kit and nothing written here.
`AccountsRoot` (`packages/app/src/account`) mounts the shared `MultiAccountApp` around the app (`sessionRequired={false}`: the accounts and the menu's context, no gate); the screen
header's `AccountEntry` is the account menu (Profile, Sign out, Switch, Add account) for someone with an
account in this browser and a Sign in link for everyone else, so the screen works the same with no
account and no server. The sign-in, register, forgot and reset password, verify email, confirm email
change, profile and provider-return pages are drawn by the kit at `/account/*`, and a sign-in returns
to the page it started from. `account-access.json` records why the app never waits for a session.

## Registering with Eywaria

An Eywaria server admits only programs someone registered, and this one is an **app** eywarian: an
application people use. It holds no key — a bundle is not a place a secret can live — and reaches
the system only through a person who signs in to it, never further than that person. Its eywarian
id is the id its definition declares (`eywarian:<id>`), and it is the `clientId` its sign-in names.

It is declared in `eywaria.registration.json` at this project's root, with the origins its dev
server is reached at — set `eywarianId` to its definition's id and the origins to its ports when you
rename it. A native app (Capacitor, Tauri) lists its webview's origins; one with no browser origin
lists none.

- **Locally**, the development Eywaria server applies every manifest of the container on start;
  after a database reset or a new manifest, run
  `devhub run @eywaria/registry-cli eywaria-registry -- apply`.
- **Anywhere else**, run `eywaria-registry apply --endpoint <wss url>` signed in with your own key, or
  register it on the console's Eywarians page.

A sign-in from an origin it does not list is refused `EYWARIAN_ORIGIN_REFUSED`.

**Who can register: `"users": "owner-reach"`.** The manifest entry admits only the accounts its owner can reach: a person who registers on their own is refused at sign-in, and the sign-in and register pages ask the server whether registration is open for this app's `clientId`, so they show no Register link and the register form says it is closed. That is the right start for an app still being built, and nobody can sign up to it by accident. To let anyone create an account, set `"users": "any"` on the entry and run the `apply` above; the Register link, the form and the social "create account" buttons then appear with no change to the code.

## Users, permissions and data from Eywaria

Eywaria is its user system; it writes none of it. Every call is decided as the signed-in person AND
this app's layer, and the server refuses whatever they do not hold — so hiding a control the person
lacks (in a SolidJS app, `useCaller()` and `useEywarianAccess(id)` from
`@eywaria/eywaria-client-solidjs`) is a convenience, not the protection. Its tables come from its store:
`(await eywaria.store()).table(name, spec)` is the signed-in person's own; data every user shares
is in the app's, `eywaria.store({ for: 'app' })`. People see their access on every eywarian at the Eywaria console's
`/account/access`. The guide, with worked examples:
`eywaria/technical-docs/best-practices/eywarian-authoring.md` in the Pandora container.
