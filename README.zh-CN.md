# HZ-9 Nx Monorepo 模板

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

> 快速创建 Nx + pnpm Monorepo 项目的脚手架，内置代码质量、文档和发布工作流。

[English](README.md) | 中文

---

## 概述

这是一个 **Nx Monorepo** 模板，专为 HZ-9 组织设计。它提供了标准化、生产就绪的 npm 包库开发基础，使用 Nx 构建系统和 pnpm workspace。

> 📖 查看 [TEMPLATE_CONTENT.md](TEMPLATE_CONTENT.md) 获取模板完整内容说明。

## 环境准备

### 系统要求

| 工具         | 版本                        | 说明                   |
| ------------ | --------------------------- | ---------------------- |
| **Node.js**  | `>=18.15.0 <19.0.0`         | 推荐 LTS 版本          |
|              | `\|\| >=20.9.0 <21.0.0`     | Node 20 LTS 也支持     |
| **pnpm**     | `8.15.9`                    | 包管理器               |
| **Git**      | `>=2.30`                    | 版本控制               |

### 快速安装

#### 1. 通过 nvm 安装 Node.js

```bash
# 使用项目 .nvmrc 安装并切换到正确的 Node 版本
nvm install
nvm use
# 或手动指定：
nvm install 18.20.2
nvm use 18.20.2
```

#### 2. 启用 pnpm

```bash
# 全局安装 pnpm（如果尚未安装）
corepack enable
corepack prepare pnpm@8.15.9 --activate
# 或通过 npm 安装：
npm install -g pnpm@8.15.9
```

#### 3. 初始化项目

```bash
# 安装依赖
pnpm install

# 构建所有包
pnpm run build

# 运行所有测试
pnpm run test

# 运行 Lint 检查
pnpm run lint

# 格式化代码
pnpm run format
```

### Git Hooks

本模板使用 **Husky v9** 管理 Git hooks：

- **pre-commit**：每次提交前运行 lint → format → build → test
- **commit-msg**：使用 **commitlint** 按 Conventional Commits 规则验证提交信息

Hooks 在 `pnpm install` 后自动安装（通过 `prepare` 脚本）。

## 项目结构

```
<repository-name>/
├── .changeset/            # 版本管理 (Changesets)
│   ├── config.json
│   └── changelog.cjs      # 自定义更新日志生成器
├── .github/
│   └── workflows/
│       └── generate-pages.yml  # GitHub Pages 自动部署
├── .husky/                # Git hooks (Husky v9)
│   ├── pre-commit
│   └── commit-msg
├── .vscode/               # IDE 配置
│   ├── launch.json        # Vitest 调试配置
│   └── settings.json      # Prettier 配置路径
├── config/                # 共享构建配置
│   ├── api-extractor.json
│   ├── tsconfig.library.json
│   ├── tsconfig.tool.json
│   └── tsdoc.json
├── docs/                  # 文档站点 (VuePress)
│   ├── .vuepress/
│   │   ├── .nvmrc
│   │   └── package.json
│   ├── api/               # API 文档（自动生成）
│   ├── changelog/         # 更新日志（自动生成）
│   ├── guide/             # 用户指南
│   └── overview/          # 项目概览
├── packages/              # 工作区包
│   ├── .template/         # 包模板（脚手架参考）
│   └── <your-packages>/   # 你的包放在这里
├── scripts/
│   ├── generate-pages.sh  # 文档生成脚本
│   └── release.sh         # 发布脚本
├── .eslintrc.js           # ESLint 配置
├── .eslintignore          # ESLint 忽略规则
├── .gitattributes         # Git 属性
├── .gitignore             # Git 忽略规则
├── .lintstagedrc.json     # lint-staged 配置
├── .markdownlint.json     # Markdown 检查规则
├── .nvmrc                 # Node 版本指定
├── .prettierrc.js         # Prettier 配置
├── .prettierignore        # Prettier 忽略规则
├── commitlint.config.js   # 提交信息规范
├── docs-build.config.json # 文档构建配置
├── LICENSE                # MIT 许可证
├── nx.json                # Nx 工作区配置
├── package.json           # 根包配置
├── pnpm-workspace.yaml    # pnpm workspace 定义
└── README.md              # 本文档
```

## 可用脚本

| 脚本                    | 说明                                    |
| ----------------------- | --------------------------------------- |
| `pnpm run build`        | 构建所有包                              |
| `pnpm run test`         | 运行所有测试                            |
| `pnpm run lint`         | Lint 检查所有包                         |
| `pnpm run format`       | 使用 Prettier 格式化代码                |
| `pnpm run format:check` | 检查代码格式                            |
| `pnpm run changeset`    | 创建新的 changeset                      |
| `pnpm run version`      | 应用 changesets 并提升版本              |
| `pnpm run publish`      | 发布包（通过 release.sh）               |
| `pnpm run docs:build`   | 生成文档站点                            |
| `pnpm nx <target>`      | 直接运行 Nx 命令                        |

## 包脚手架

每个包位于 `packages/` 下，遵循一致的结构（参考 `packages/.template/`）：

```
packages/<package-name>/
├── docs/
│   └── guide/            # 包的文档
├── src/
│   ├── index.ts          # 主入口
│   └── index.test.ts     # 单元测试 (Vitest)
├── CHANGELOG.md          # Changesets 自动生成
├── LICENSE               # MIT 许可证
├── package.json          # 包配置
├── project.json          # Nx 项目配置
├── tsconfig.json         # TypeScript 配置
├── vite.config.mts       # Vite 构建配置
└── README.md             # 包说明
```

## 环境支撑

### 开发环境

| 环境         | 支持     | 说明                               |
| ------------ | -------- | ---------------------------------- |
| **VS Code**  | ✅ 完整  | 内置 `.vscode/settings.json`      |
| **WebStorm** | ✅ 可用  | 可能需要手动配置 Prettier           |
| **Neovim**   | ✅ 可用  | 标准 ESLint/Prettier 支持          |

### CI/CD 平台

| 平台             | 支持     | 说明                              |
| ---------------- | -------- | --------------------------------- |
| **GitHub Actions** | ✅ 完整 | 预配置部署流水线                   |
| **GitLab CI**    | ➕ 可适配 | 可参考 workflow 文件迁移           |
| **Jenkins**      | ➕ 可适配 | 使用相同的 shell 脚本              |

### 操作系统

| 系统       | 支持     | 说明                              |
| ---------- | -------- | --------------------------------- |
| **macOS**  | ✅ 完整  | 主要开发平台                       |
| **Linux**  | ✅ 完整  | CI/CD 运行环境 (Ubuntu)           |
| **Windows** | ⚠️ Git Bash | Shell 脚本可能需要适配          |

## 快速开始

### 步骤 1：从模板创建仓库

在 GitHub 上点击 **"Use this template"**，或克隆并重置：

```bash
# 从模板创建新仓库
gh repo create <your-org>/<repository-name> --template hz-9/nx-template --public
```

### 步骤 2：初始化和自定义

```bash
# 克隆新仓库
git clone https://github.com/<your-org>/<repository-name>.git
cd <repository-name>

# 更新项目名称
# 编辑 package.json - 修改 "name" 字段
# 编辑 docs-build.config.json - 更新 site/base/title

# 安装依赖
nvm use
pnpm install
```

### 步骤 3：创建新包

```bash
# 复制模板包
cp -r packages/.template packages/<your-package>
# 自定义包：
# - 编辑 package.json (name, description)
# - 编辑 project.json (更新 sourceRoot)
# - 编辑 vite.config.mts (更新入口/外部依赖)
# - 在 src/ 中编写代码
# - 添加 docs/guide 编写文档
```

## 文档

项目使用 **VuePress + vuepress-theme-hope** 文档站点，通过 GitHub Actions 自动构建并部署到 GitHub Pages。

### 编写文档

1. **包指南**：在 `packages/<name>/docs/guide/` 下添加 markdown 文件
2. **更新日志**：由 Changesets 自动生成
3. **API 文档**：通过 API Extractor 从 TSDoc 注释生成

### 本地预览

```bash
# 生成 VuePress 配置和内容
pnpm run docs:build

# 启动文档站点
cd docs/.vuepress
npm run docs:dev
```

## 版本管理与发布

使用 **Changesets** 进行版本管理：

```bash
# 创建 changeset
pnpm changeset

# 应用 changesets 并提升版本
pnpm version

# 发布（需先更新 scripts/release.sh 中的 npm token）
pnpm run publish
```

## 许可证

[MIT](LICENSE) © 2024 HZ-9
