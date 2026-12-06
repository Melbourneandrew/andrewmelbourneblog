# Development blog

[Visit the site](https://blog.melbourneandrew.com). Edit Markdown and front matter in `src/posts/`. Preserve the slug for existing links. Published post bodies were copied from a verified snapshot of the production SQLite database. The legacy browser editor is retired. Only public content belongs in this repository.

## Verify and deploy

Use Node 22.23.4 or later. Run `npm ci` and `npm run verify`. Run `npm run preview` to inspect the static build locally. Open a pull request and wait for the verification job. After merging, check out the exact `origin/main` revision in a clean worktree, repeat verification, then run `npx wrangler deploy --message="$(git rev-parse HEAD)"`. The checked-in Cloudflare configuration publishes only this site. Verify the production HTTPS page and affected links. Preserve the previous Worker version for rollback with `npx wrangler rollback <version>`.
