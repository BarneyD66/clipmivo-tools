# Contributing

Branch from main and open a pull request. Use Node.js 22 or later.
Run `npm ci --ignore-scripts` and `npm test` at the repository root.
The suite checks package contents, syntax and client behavior using local fixtures.
No account or API key is needed. Use synthetic examples only.

For an intentional package change, review the dry-run file list with
`npm pack --workspaces --dry-run --ignore-scripts` and explain any change
to the allowlist in the pull request. Wait for checks and maintainer review.
Merging a change does not publish a package or deploy the website.
