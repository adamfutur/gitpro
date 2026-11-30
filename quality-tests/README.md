# GitCat frontend quality tests

An isolated test harness for the existing GitCat TypeScript frontend. It bundles the original source files with esbuild, without copying application logic or modifying the production frontend dependencies.

| Framework | Scope |
|---|---|
| Jest | Repository health and risk scoring boundaries, display mappings (17 cases) |
| Mocha + Node assert | Relative timestamps and language colors (6 cases) |
| Jasmine | REST client behavior, authentication, JSON requests and error handling with mocked fetch (7 cases) |

## Run locally

Requires Node.js 22+ and npm. From the repository root:

```sh
cd quality-tests
npm install
npm test
```

Run individual suites after `npm run build`:

```sh
npm run test:jest
npm run test:mocha
npm run test:jasmine
```

The test harness uses deterministic dates and mock HTTP responses. No credentials, GitHub API calls, LLM calls or running backend are needed. It does not provide browser rendering, live integration, or end-to-end coverage.

Using three frameworks is a deliberate learning exercise: ordinarily a team would standardize on one runner rather than maintain overlapping tooling. Here each framework exercises a distinct set of production modules. Dependency versions are pinned directly; generate and commit an npm lockfile after reviewing installation locally.

The GitHub Actions workflow runs the suites on branch pushes and relevant PR changes. Check Actions for actual results; do not infer passing tests from the presence of a workflow.
