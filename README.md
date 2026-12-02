# Paleo's Skills

My personal collection of agent skills.

See [Authoring Skills](docs/authoring-skills.md) for skill changes and releases.

## paroicms-website

Guidelines for working on a ParoiCMS website directory (themes, templates, configuration).

```sh
npx skills add https://github.com/paleo/paleo-skills --skill paroicms-website
```

## pleasant-bem-css

Pleasant BEM syntax and methodology for writing CSS class names.

```sh
npx skills add https://github.com/paleo/paleo-skills --skill pleasant-bem-css
```

## sharp-testing

Rules for unit and integration tests without accumulating.

```sh
npx skills add https://github.com/paleo/paleo-skills --skill sharp-testing
```

## sharp-writing

Conventions for writing sharp, concise prose and Markdown, for humans and AI agents.

```sh
npx skills add https://github.com/paleo/paleo-skills --skill sharp-writing
```

## sysadmin

Discipline for administering a machine from a git repo that documents its configuration: `docs/` runbooks, a `.reports/` journal, and running commands safely.

```sh
npx skills add https://github.com/paleo/paleo-skills --skill sysadmin
```

### Configure the sysadmin workflow

Add this section to your administration repository's agent instructions:

```md
## Sysadmin workflow

Follow the `sysadmin` skill: record steps as runbooks under `docs/`, keep a per-task `.reports/` journal, and run commands carefully.

Two agents work on this repo — your role depends on which you are:

- **Laptop**: **support** — edits docs, never executes on the server.
- **VPS** (`~/<path-to-admin-repository>` on `<hostname>`, as `<user>`): **operator** — edits docs *and* executes.
```

Replace the placeholders with values specific to the machine (the server) you run commands on:

- `<path-to-admin-repository>`: the path to the repository;
- `<hostname>`: the VPS hostname;
- `<user>`: the Linux user you log in as on the server.

## top-down-typescript

TypeScript and JavaScript coding style conventions, built around top-down narrative ordering and functions over classes.

```sh
npx skills add https://github.com/paleo/paleo-skills --skill top-down-typescript
```

## Local environment installation

```sh
mkdir .plans
npx -y alignfirst workspace setup
```

## License

[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
