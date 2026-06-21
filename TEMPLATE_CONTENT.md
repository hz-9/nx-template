# Nx Monorepo 模板内容说明

> 本文档详细说明该 Nx Monorepo 模板中包含的所有组件、配置和工作流。
> 基于对 `lint-nx` 和 `tool-nx` 两个生产仓库的抽象化整理。

---

## 1. 技术栈总览

| 类别         | 技术/工具                    | 版本        | 说明                         |
| ------------ | ----------------------------- | ----------- | ---------------------------- |
| **包管理**   | pnpm                          | 8.15.9      | 高性能包管理器               |
| **Monorepo** | Nx                            | 19.0.0      | 智能 Monorepo 任务编排       |
| **构建**     | Vite                          | ^5.0.0      | 快速构建工具                 |
| **语言**     | TypeScript                    | ^5.0.0      | 类型安全                     |
| **测试**     | Vitest                        | ^1.0.0      | 单元测试框架（Vite 原生）    |
| **Lint**     | ESLint                        | ^8.57.0     | 代码检查（Airbnb 风格）      |
| **格式化**   | Prettier                      | ^3.2.5      | 代码格式化（含 import 排序） |
| **提交规范** | commitlint                    | ^19.2.2     | Conventional Commits         |
| **Git Hooks**| Husky + lint-staged           | v9 + v15    | 提交前自动检查               |
| **版本管理** | Changesets                    | ^2.27.1     | 语义化版本 + Changelog       |
| **文档站点** | VuePress + vuepress-theme-hope| v2          | 文档网站生成                 |
| **API 文档** | API Extractor + API Documenter| v7 + v7     | 从 TSDoc 注释生成 API 文档   |
| **CI/CD**    | GitHub Actions                | -           | 自动部署文档到 Pages         |

---

## 2. 根目录配置详解

### 2.1 `package.json` - 工作区根配置

- **name**: `hz-9-nx-template`（使用模板时请修改）
- **private**: `true`（根包不发布）
- **engine**: Node >=18.15.0 <19.0.0 \|\| >=20.9.0 <21.0.0
- **packageManager**: pnpm@8.15.9
- **Scripts**:
  - `build/test/lint` → Nx 多任务并行
  - `format` → Prettier 格式化
  - `prepare` → Husky 初始化
  - `changeset/version/publish` → Changesets 版本管理
  - `docs:build` → 文档站点生成

**devDependencies** 已预置：
- Nx 生态：`nx`, `@nx/eslint`, `@nx/vite`
- 代码规范：`eslint`, `@hz-9/eslint-config-airbnb-ts`, `prettier`, `@hz-9/prettier-config`, `@trivago/prettier-plugin-sort-imports`
- Git hooks：`husky`, `lint-staged`, `@commitlint/cli`, `@commitlint/config-conventional`
- 构建测试：`typescript`, `vite`, `vitest`, `@types/node`
- 版本发布：`@changesets/cli`, `@changesets/changelog-git`
- API 文档：`@microsoft/api-extractor`, `@microsoft/api-documenter`

### 2.2 `nx.json` - Nx 工作区配置

- **defaultBase**: `master`
- **Plugins**: `@nx/eslint`, `@nx/vite`
- **targetDefaults**:
  - `build`: 依赖上游构建完成 → 输出 `lib/`, `dist/` → 仅使用 production 输入
  - `test`: 依赖构建完成
  - `lint`: 使用默认输入 + 根 ESLint 配置
  - `api-report`: 依赖构建完成
- **namedInputs**: 区分 `default`（所有文件）和 `production`（排除测试文件）

### 2.3 `pnpm-workspace.yaml`

```yaml
packages:
  - 'packages/*'
```

所有子包均放在 `packages/` 目录下。

### 2.4 `.nvmrc`

```
v18.20.2
```

开发推荐使用 Node 18.20.2 LTS。

---

## 3. 代码规范体系

### 3.1 ESLint（`.eslintrc.js` + `.eslintignore`）

基于 `@hz-9/eslint-config-airbnb-ts`（Airbnb TypeScript 规范）：
- 完整的 Airbnb 基础规则集（8 大类 200+ 规则）
- 继承自 `@hz-9/eslint-config-airbnb-ts` 的 TypeScript 支持
- 忽略规则覆盖：依赖目录、构建产物、文档产物、临时文件

### 3.2 Prettier（`.prettierrc.js` + `.prettierignore`）

基于 `@hz-9/prettier-config`，扩展：
- `@trivago/prettier-plugin-sort-imports`：自动排序 import 语句
- 导入排序顺序：`@core/*` → `@server/*` → `@hz-9/*` → `@hz-9-*` → `@/*` → 相对路径
- importOrderSeparation、SortSpecifiers、GroupNamespaceSpecifiers 均开启
- 忽略规则与 ESLint 对齐

### 3.3 lint-staged（`.lintstagedrc.json`）

提交前对暂存文件自动执行：
- `*.{js,jsx,ts,tsx}` → Prettier 格式化 → ESLint 修复
- `*.{json,css,md}` → Prettier 格式化

### 3.4 commitlint（`commitlint.config.js`）

- 扩展：`@commitlint/config-conventional`
- 规则：Conventional Commits 标准格式
- `scope-enum`：需用户自定义 scope 列表

### 3.5 Markdownlint（`.markdownlint.json`）

- MD013（行长度限制）：关闭
- MD024（重复标题）：仅检查同级
- MD033（HTML 元素）：允许常见行内元素
- MD036（强调作为标题）：关闭

---

## 4. Git 基础设施

### 4.1 `.gitignore`

覆盖忽略项：
- 依赖目录、构建产物、文档产物
- 调试日志、Nx 缓存、IDE 文件
- OS 系统文件、临时文件

### 4.2 `.gitattributes`

- `pnpm-lock.yaml`：使用文本合并策略
- 其他锁文件：使用二进制合并策略
- `*.json`：标记为 JSON-with-Comments 语言

### 4.3 Husky Hooks（`.husky/`）

**pre-commit**：
```bash
pnpm run lint
pnpm run format
pnpm run build
pnpm run test
```
提交前依次执行：Lint → 格式化 → 构建 → 测试

**commit-msg**：
```bash
npx --no -- commitlint --edit $1
```
提交时验证消息格式是否符合 Conventional Commits。

### 4.4 GitHub Actions（`.github/workflows/generate-pages.yml`）

自动构建文档站点并部署到 GitHub Pages：
1. Checkout 代码
2. Node 18 + pnpm 环境
3. `pnpm install`
4. 执行 `generate-pages.sh` 生成文档内容
5. Node 20 环境构建 VuePress
6. Upload & Deploy

---

## 5. 共享构建配置（`config/`）

### 5.1 `api-extractor.json`

Microsoft API Extractor 配置：
- 从 TypeScript 源码生成统一 API 报告
- 自动生成 `.d.ts` Rollup 文件
- API 报告输出到 `docs/.markdowns/`
- 忽略 `ae-forgotten-export` 和 `ae-missing-release-tag` 警告

### 5.2 `tsconfig.library.json` / `tsconfig.tool.json`

共享 TypeScript 配置：
- 目标：ES2021
- 模块：Node16
- 开启严格模式、声明文件、SourceMap
- 输出到 `lib/`，源码在 `src/`

### 5.3 `tsdoc.json`

自定义 TSDoc 标签注册：
- @Author, @Date, @LastEditors, @LastEditTime, @Description

---

## 6. 文档系统

### 6.1 `docs-build.config.json`

基于 `@hz-9/docs-build` 工具的配置：
- `site`/`base`/`title`：站点信息（需用户自定义）
- `locales`：中英双语支持
- `scan.packages`：自动扫描 packages 生成文档

### 6.2 `docs/` 目录结构

```
docs/
├── overview/          # 项目概览（中英文）
├── guide/             # 用户指南（由脚本从 packages 同步）
├── changelog/         # 更新日志（由脚本从 packages 同步）
├── api/               # API 文档（由 api-extractor 生成）
└── .vuepress/         # VuePress 构建环境
    ├── .nvmrc         # Node 20.20.2
    └── package.json   # VuePress + vuepress-theme-hope
```

### 6.3 文档生成脚本（`scripts/generate-pages.sh`）

自动化流程：
1. 格式化 + Lint + 构建 + 测试
2. 清理旧的生成文档
3. 从各 packages 同步 guide 文档
4. 从各 packages 同步 CHANGELOG
5. 从各 packages 同步 API 文档
6. 运行 `@hz-9/docs-build` 生成 VuePress 配置

---

## 7. 发布脚本

### 7.1 `scripts/release.sh`

自动化发布流程：
1. 记录各包当前版本
2. `pnpm changeset version` 提升版本
3. 更新 lockfile
4. 检测变更包
5. Git commit + tag
6. `pnpm publish`（默认注释，需手动启用）

---

## 8. 包模板（`packages/.template/`）

> 快速创建新包的脚手架，复制后直接开始编码。

### 文件清单

| 文件                 | 说明                           |
| -------------------- | ------------------------------ |
| `package.json`       | 包配置（含 CJS/ESM 双格式导出）|
| `project.json`       | Nx 项目配置（build/test/lint/api-report） |
| `vite.config.mts`    | Vite 构建配置（CJS + ESM + dts）       |
| `tsconfig.json`      | TypeScript 配置（继承共享配置）         |
| `src/index.ts`       | 入口文件                       |
| `src/index.test.ts`  | 单元测试模板                   |

### 包特性

- **双格式导出**：CJS（`lib/index.js`）+ ESM（`lib/index.mjs`）
- **类型声明**：由 `vite-plugin-dts` 自动生成
- **SourceMap**：开启调试支持
- **Nx Targets**：
  - `build` → `@nx/vite:build`
  - `test` → `@nx/vite:test`
  - `lint` → `@nx/eslint:lint`
  - `api-report` → api-extractor + api-documenter

---

## 9. IDE 配置（`.vscode/`）

### `settings.json`

```json
{
  "prettier.useEditorConfig": false,
  "prettier.configPath": ".prettierrc.js"
}
```

确保 VS Code 使用项目的 Prettier 配置而非 EditorConfig。

### `launch.json`

Vitest 调试配置，支持在 VS Code 中直接调试单元测试。

---

## 10. 工作流总览

### 开发工作流

```mermaid
graph LR
    A[创建新包] --> B[编写代码]
    B --> C[编写测试]
    C --> D[git add]
    D --> E[git commit]
    E --> F{Husky}
    F --> G[Lint & Format]
    F --> H[Build & Test]
    G --> I[commitlint 验证]
    H --> I
    I --> J[提交成功]
```

### 发布工作流

```mermaid
graph LR
    A[pnpm changeset] --> B[提交 changeset]
    B --> C[pnpm version]
    C --> D[生成 CHANGELOG]
    D --> E[Git tag]
    E --> F[pnpm publish]
```

### 文档发布工作流（CI/CD）

```mermaid
graph LR
    A[Push to master] --> B[GitHub Actions]
    B --> C[Build & Test]
    C --> D[生成文档内容]
    D --> E[构建 VuePress]
    E --> F[Deploy to Pages]
```

---

## 11. 从哪里开始

当你使用本模板创建一个新仓库后，需要自定义以下内容：

1. **修改根配置**：
   - `package.json` → `name` 字段
   - `docs-build.config.json` → `site`, `base`, `title`, `description`
   - `commitlint.config.js` → `scope-enum` 规则

2. **创建你的包**：
   ```bash
   cp -r packages/.template packages/<your-package>
   ```

3. **初始化 Git**：
   ```bash
   rm -rf .git
   git init
   git add .
   git commit -m "chore: init from nx-template"
   ```

4. **安装依赖**：
   ```bash
   nvm use
   pnpm install
   ```
