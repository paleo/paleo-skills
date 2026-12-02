# Assistant Guide

This repository publishes agent skills from `skills/`. See [Authoring Skills](docs/authoring-skills.md) for skill structure and release steps.

Work directly on `main`. This repository does not branch per ticket.

Increment ticket IDs from the highest existing directory in `.plans/`. Ask the user when unsure.

There is no build, test suite, or dev server. For changes under `docs/`, run `npx -y alignfirst docmap --check`.
