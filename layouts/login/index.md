# Login

Standalone sign-in page: SSO first, email + password second, inline errors, no app shell.

- **Category:** Layout · Standalone
- **Reference:** [index.html](index.html) · [dark](index.dark.png) · [light](index.light.png)
- **CSS:** `ferrite.css` → `.fe-auth`, `.fe-auth__card`, `.fe-auth__brand`, `.fe-auth__title`, `.fe-auth__or`, `.fe-auth__foot`, `.fe-btn--block` · **JS:** page script only (demo validation)

## When to use

- Sign-in, MFA code entry, password reset, invite acceptance: anything before the user has a session.
- **Not** inside the app; session-expired inside the app should be a [Dialog](../../components/dialog/index.md) that keeps the page.

## Regions

```
                 ■ ferrite
                 Sign in to console
                 acme-infra · prod-apse1        ← which org/cluster you are signing in to
                 [ERR Email or password is incorrect]   ← only after a failed attempt
                 [ Continue with SSO · okta     ]
                 ───────────── or ─────────────
                 Email     [               ]
                 Password  [            ] Show     Forgot password
                 ☑ Keep me signed in for 12 h
                 [          Sign in             ]
                 v2.14.0 · status · docs
```

## Interaction flow

- Email validates on blur and submit; the error says what format is expected.
- Password has a Show/Hide toggle (`aria-pressed`) and a Caps Lock hint.
- Submit shows the busy state and disables the button (no double submit).
- **Failed sign-in:** one alert at the top of the form ("Email or password is incorrect", attempts left). The password clears and gets focus; the email stays. Never say which of the two was wrong.
- SSO button shows busy, then redirects. In the demo, password `wrong` triggers the error state.

## Components used

[Field](../../components/field/index.md) · [Button](../../components/button/index.md) · [Alert](../../components/alert/index.md) · [Checkbox](../../components/checkbox-radio/index.md) · [Toast](../../components/toast/index.md)

## States

Default · email invalid (inline, under the field) · credentials rejected (alert, password invalid) · busy · locked ("Too many attempts. Try again at 14:20.") · SSO-only org (hide the password form, show only the SSO button and a note).

## UX rules

1. **SSO first** when the org has it. It is the secure path, so make it the easy path.
2. **Name the target.** Show org/cluster under the title so users on the wrong tenant notice before typing.
3. **One error place for credentials** (alert at top), inline errors only for format problems.
4. **Large controls** (`--control-lg`, 32px) on this page; it is a standalone form, not a dense table.
5. **No marketing.** Brand mark, title, form, version. That is all.

## Responsive

Card is 380px max and centered; below that it fills width with `--space-4` padding. Works at 320px.

## Accessibility

- `autocomplete="username"` and `current-password` so password managers work.
- Error alert has `role="alert"`; invalid fields have `aria-invalid="true"`.
- Reveal button announces state with `aria-pressed` and label change.

## Markup

```html
<main class="fe-auth">
  <div class="fe-auth__card">
    <div class="fe-auth__brand"><span class="fe-mark"></span>ferrite</div>
    <h1 class="fe-auth__title">Sign in to console</h1>
    <a class="fe-btn fe-btn--lg fe-btn--block" href="/sso/start">Continue with SSO · okta</a>
    <div class="fe-auth__or">or</div>
    <form class="fe-stack" hx-post="/login" hx-target="this" hx-swap="outerHTML">
      <div class="fe-field"><label for="email">Email</label><input class="fe-input" id="email" type="email" autocomplete="username"></div>
      <button class="fe-btn fe-btn--lg fe-btn--primary fe-btn--block">Sign in</button>
    </form>
  </div>
</main>
```

## Tokens

`--bg` (page), `--accent` (mark, primary), `--err-soft` (error alert), `--control-lg`, `--font-mono` (footer).

## Do / Don't

- **Do** keep the email after a failed attempt.
- **Don't** use a background image, gradient or illustration.
- **Don't** reveal whether an account exists.

## Related

[App shell](../app-shell/index.md) · [States](../states/index.md) · [Settings](../settings/index.md)
