# Versioning, Changelog & Release Workflow

This repository follows **Semantic Versioning (`SemVer`)**, **Conventional Commits**, and automated **GitHub Actions CI/CD** so every update is cleanly documented and packaged for **ThemeForest**, **UI8**, **Gumroad**, and **Lemon Squeezy**.

---

## 1. Branching Strategy (GitHub Flow)
- `main` — Always production-ready and deployable.
- `feat/<name>` — New features, components, or dashboard workspaces.
- `fix/<name>` — Bug fixes or UI regressions.
- `docs/<name>` — Documentation or README updates.

Never commit large features directly to `main`—open a Pull Request so **GitHub Actions CI** (`typecheck`, `lint`, `build`) validates the code first.

---

## 2. Conventional Commits (Enforced by Commitlint)
Every commit message must follow:
```text
<type>(optional scope): <short imperative description>
```

| Type | When to use | SemVer Impact | Appears in `CHANGELOG.md`? |
| :--- | :--- | :--- | :--- |
| `feat:` | New feature, widget, or page | `MINOR` (`1.x.0`) | Yes (**Features**) |
| `fix:` | Bug fix or visual regression | `PATCH` (`1.0.x`) | Yes (**Bug Fixes**) |
| `perf:` | Performance optimization | `PATCH` (`1.0.x`) | Yes (**Performance**) |
| `docs:` | Documentation updates | `PATCH` (`1.0.x`) | Yes (**Documentation**) |
| `refactor:` / `style:` / `chore:` | Internal cleanup, formatting, tooling | None | Hidden |
| `feat!:` or `BREAKING CHANGE:` | Breaking API / design token change | `MAJOR` (`x.0.0`) | Yes (**BREAKING CHANGES**) |

Examples:
```bash
git commit -m "feat(crm): add deal priority filter and inline edit"
git commit -m "fix(rtl): align sheet close button in RTL mode"
git commit -m "docs: add Supabase integration guide"
```

---

## 3. Creating a New Release
Once your PRs are merged into `main`:

```bash
# 1. Pull latest main
git checkout main
git pull origin main

# 2. Preview what version & changelog will be generated (no files modified)
npm run release:dry

# 3. Generate release (auto-bumps package.json, src/config/version.json, CHANGELOG.md, and creates git tag)
npm run release
# Or force a specific bump:
# npm run release:minor
# npm run release:major

# 4. Push commit and tag to GitHub
git push --follow-tags origin main
```

---

## 4. Automated GitHub Release & Marketplace `.zip`
When a `v*.*.*` tag is pushed:
1. `.github/workflows/release.yml` runs `typecheck`, `lint`, and `build`.
2. It generates a clean archive (`aetheris-admin-template-vX.Y.Z.zip`) via `git archive` (automatically excluding `node_modules`, `.next`, and `.git`).
3. It publishes a **GitHub Release** with release notes and attaches the `.zip` file.
4. Download that `.zip` from GitHub Releases and upload it directly to **ThemeForest**, **UI8**, **Gumroad**, or **Lemon Squeezy**, copying the new section from `CHANGELOG.md` into the marketplace changelog field.
