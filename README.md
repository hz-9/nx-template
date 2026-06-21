# HZ-9 Nx Monorepo Template

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

> A scaffold for quickly creating Nx + pnpm monorepo projects with built-in code quality, documentation, and publishing workflows.

English | [中文](README.zh-CN.md)

---

## Overview

This is a **Nx Monorepo** template for HZ-9 organization. It provides a standardized, production-ready foundation for creating npm package libraries using the Nx build system with pnpm workspace.

> 📖 查看 [TEMPLATE_CONTENT.md](TEMPLATE_CONTENT.md) 获取模板完整内容说明。

## Environment Preparation

### System Requirements

| Tool         | Version                   | Notes                              |
| ------------ | ------------------------- | ---------------------------------- |
| **Node.js**  | `>=18.15.0 <19.0.0`       | LTS version recommended            |
|              | `\|\| >=20.9.0 <21.0.0`   | Node 20 LTS also supported         |
| **pnpm**     | `8.15.9`                  | Package manager                    |
| **Git**      | `>=2.30`                  | Version control                    |

### Quick Setup

#### 1. Install Node.js via nvm

```bash
# Use the project's .nvmrc to install and switch to the correct Node version
nvm install
nvm use
# Or manually:
nvm install 18.20.2
nvm use 18.20.2
```

#### 2. Enable pnpm

```bash
# Install pnpm globally (if not already installed)
corepack enable
corepack prepare pnpm@8.15.9 --activate
# Or install via npm:
npm install -g pnpm@8.15.9
```

#### 3. Bootstrap the Project

```bash
# Install dependencies
pnpm install

# Build all packages
pnpm run build

# Run all tests
pnpm run test

# Run linting
pnpm run lint

# Format code
pnpm run format
```

### Git Hooks

This template uses **Husky v9** to manage Git hooks:

- **pre-commit**: Runs lint → format → build → test before each commit
- **commit-msg**: Validates commit messages using **commitlint** with Conventional Commits rules

Hooks are automatically installed after `pnpm install` (via the `prepare` script).

## Project Structure

```
<repository-name>/
├── .changeset/            # Version management (Changesets)
│   ├── config.json
│   └── changelog.cjs      # Custom changelog generator
├── .github/
│   └── workflows/
│       └── generate-pages.yml  # GitHub Pages auto-deploy
├── .husky/                # Git hooks (Husky v9)
│   ├── pre-commit
│   └── commit-msg
├── .vscode/               # IDE settings
│   ├── launch.json        # Vitest debug config
│   └── settings.json      # Prettier config path
├── config/                # Shared build configurations
│   ├── api-extractor.json
│   ├── tsconfig.library.json
│   ├── tsconfig.tool.json
│   └── tsdoc.json
├── docs/                  # Documentation site (VuePress)
│   ├── .vuepress/
│   │   ├── .nvmrc
│   │   └── package.json
│   ├── api/               # API docs (generated)
│   ├── changelog/         # Changelogs (generated)
│   ├── guide/             # User guides
│   └── overview/          # Project overview
├── packages/              # Workspace packages
│   ├── .template/         # Package template (scaffold reference)
│   └── <your-packages>/   # Your packages go here
├── scripts/
│   ├── generate-pages.sh  # Documentation generation script
│   └── release.sh         # Release & publish script
├── .eslintrc.js           # ESLint configuration
├── .eslintignore          # ESLint ignore rules
├── .gitattributes         # Git attributes
├── .gitignore             # Git ignore rules
├── .lintstagedrc.json     # lint-staged configuration
├── .markdownlint.json     # Markdown lint rules
├── .nvmrc                 # Node version specification
├── .prettierrc.js         # Prettier configuration
├── .prettierignore        # Prettier ignore rules
├── commitlint.config.js   # Commit message conventions
├── docs-build.config.json # Documentation build configuration
├── LICENSE                # MIT License
├── nx.json                # Nx workspace configuration
├── package.json           # Root package configuration
├── pnpm-workspace.yaml    # pnpm workspace definition
└── README.md              # This file
```

## Available Scripts

| Script                | Description                                      |
| --------------------- | ------------------------------------------------ |
| `pnpm run build`      | Build all packages (`nx run-many --target=build`) |
| `pnpm run test`       | Run all tests                                    |
| `pnpm run lint`       | Lint all packages                                |
| `pnpm run format`     | Format code with Prettier                        |
| `pnpm run format:check` | Check code formatting                          |
| `pnpm run changeset`  | Create a new changeset                           |
| `pnpm run version`    | Apply changesets and bump versions               |
| `pnpm run publish`    | Release packages (via release.sh)                |
| `pnpm run docs:build` | Generate documentation site                      |
| `pnpm nx <target>`    | Run Nx commands directly                         |

## Package Scaffold

Each package under `packages/` follows a consistent structure (see `packages/.template/`):

```
packages/<package-name>/
├── docs/
│   └── guide/            # Package-specific documentation
├── src/
│   ├── index.ts          # Main entry point
│   └── index.test.ts     # Unit tests (Vitest)
├── CHANGELOG.md          # Auto-generated by Changesets
├── LICENSE               # MIT License
├── package.json          # Package configuration
├── project.json          # Nx project configuration
├── tsconfig.json         # TypeScript configuration
├── vite.config.mts       # Vite build configuration
└── README.md             # Package readme
```

## Environment Support

### Development Environments

| Environment | Support | Notes                               |
| ----------- | ------- | ----------------------------------- |
| **VS Code** | ✅ Full | `.vscode/settings.json` included    |
| **WebStorm** | ✅ Yes | May need manual Prettier config     |
| **Neovim**  | ✅ Yes | Standard ESLint/Prettier support    |

### CI/CD Platforms

| Platform     | Support | Notes                                    |
| ------------ | ------- | ---------------------------------------- |
| **GitHub Actions** | ✅ Full | `.github/workflows/` preconfigured |
| **GitLab CI** | ➕ Easy | Adapt the workflow file                 |
| **Jenkins**  | ➕ Easy | Use the same shell scripts               |

### Operating Systems

| OS       | Support | Notes                              |
| -------- | ------- | ---------------------------------- |
| **macOS** | ✅ Full | Primary development platform       |
| **Linux** | ✅ Full | CI/CD runs on Ubuntu               |
| **Windows** | ⚠️ Git Bash | Shell scripts may need adjustments |

## Getting Started

### Step 1: Create a New Repository from Template

Click **"Use this template"** on GitHub or clone and reset:

```bash
# Create a new repository from this template
gh repo create <your-org>/<repository-name> --template hz-9/nx-template --public
```

### Step 2: Initialize and Customize

```bash
# Clone the new repository
git clone https://github.com/<your-org>/<repository-name>.git
cd <repository-name>

# Update project name
# Edit package.json - change "name" field
# Edit docs-build.config.json - update site/base/title

# Install dependencies
nvm use
pnpm install
```

### Step 3: Create a New Package

```bash
# Copy the template package
cp -r packages/.template packages/<your-package>
# Customize the package:
# - Edit package.json (name, description)
# - Edit project.json (update sourceRoot)
# - Edit vite.config.mts (update entry/externals)
# - Write your code in src/
# - Add docs/guide for documentation
```

## Documentation

The project uses a **VuePress + vuepress-theme-hope** documentation site, auto-built and deployed to GitHub Pages via GitHub Actions.

### Writing Documentation

1. **Package Guide**: Add markdown files under `packages/<name>/docs/guide/`
2. **Changelog**: Auto-generated from Changesets
3. **API Docs**: Generated from TSDoc comments via API Extractor

### Preview Locally

```bash
# Generate VuePress config and content
pnpm run docs:build

# Then serve the site
cd docs/.vuepress
npm run docs:dev
```

## Versioning & Publishing

We use **Changesets** for version management:

```bash
# Create a changeset
pnpm changeset

# Apply changesets and bump versions
pnpm version

# Publish (after updating scripts/release.sh with your npm token)
pnpm run publish
```

## License

[MIT](LICENSE) © 2024 HZ-9
