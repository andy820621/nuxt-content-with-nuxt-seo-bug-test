# Nuxt Content + Nuxt SEO Bug Reproduction

This repository demonstrates a bug where `asSeoCollection` ignores custom schema fields.

## The Bug

When passing a `schema` parameter to `asSeoCollection`, custom fields are not created in the SQLite database.

## Reproduction Steps

1. `pnpm install`
2. `pnpm dev`
3. Visit `http://localhost:3000`
4. See error: `SqliteError: no such column: published`

## Expected vs Actual

- **Expected**: Both SEO fields and custom schema fields (`published`, `date`) available
- **Actual**: Only SEO fields created, custom fields ignored

## Workaround

See `content.config.ts` - uncomment the "Fixed version" and comment out the "Broken version".

## Issue

Filed at: [link to issue once created]
