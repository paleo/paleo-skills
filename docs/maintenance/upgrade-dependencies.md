---
title: Upgrading Dependencies
read_when:
  - upgrading or updating dependencies
---

# Upgrading Dependencies

Refuse to start when the working tree is dirty: `git status` must report nothing to commit.

## Procedure

```sh
# Update `package.json`. `--dep` leaves out `packageManager` and peer dependencies.
npx --yes npm-check-updates -u --dep "prod,dev,optional"

npm install
npm update
```

`npm update` moves the indirect dependencies of the lock file. The repository has no build, typecheck, lint or test.

Rules:

- Upgrade every dependency, major versions included. Set each [pinned package](#pinned-packages) back to the latest version of its allowed range before the install.
- Leave the Node and npm versions unchanged: `.nvmrc` and `packageManager`.
- Fix what breaks. Read the migration guide of each new major version.
- When a dependency causes too much trouble, revert it to its previous version and pin it below, with the reason.
- When the reason of a pin no longer holds, remove the pin.
- npm warns about install scripts not yet approved (`npm install-scripts approve`). Leave the warning, and approve none.

## Pinned packages

None.

## Resetting `node_modules` and the lock file

As a last resort, when the install stays broken, delete `node_modules` and the lock file, then install again:

```sh
rm -rf node_modules package-lock.json
npm install
```
