# Repository Guidelines

## プロジェクト構成とモジュール整理
npm workspaces を核にしたモノレポです。フロントエンドは `apps/web` の Next.js App Router で、ルートは `app/(dashboard)/(tasks)` などのグループと `lib/` の共通ヘルパーで整理します。バックエンドは `apps/api` の Fastify サービスで、`application/use-cases`・`infrastructure`・`interfaces/http` の層に分割。共通資産は `packages/contracts`（Zod DTO）、`packages/domain`（タスク集約と `TaskRepository` 抽象）、`packages/ui`（ダークテーマ対応 React UI）に配置し、設計詳細は `docs/architecture.md` と `docs/backend-architecture-super-easy.md` を参照します。

## アーキテクチャ概要
README に記載の通りクリーンアーキテクチャを適用し、フロントとバックが DTO とドメインを共有します。代表的なフローは `POST /tasks` → Fastify ルート → `TaskCreateSchema` 検証 → `CreateTaskUseCase` → `InMemoryTaskRepository` → DTO 変換 → レスポンスの順。新リソースを追加するときは DTO → ドメイン → ユースケース → ルート → `createContainer` 登録の手順で進めると整合性を保てます。React Query と `lib/api-client.ts` が API 通信を抽象化し、Zod スキーマで実行時安全性を担保します。

## 開発・ビルド・テストコマンド
- `npm install` – ルートと各ワークスペースの依存解決。
- `npm run dev` – API (http://localhost:3333) と Web (http://localhost:3000) を同時起動。
- `npm run dev:api` / `npm run dev:web` – 単一サービスのウォッチ実行。
- `npm run build` – すべてのワークスペースをビルド。
- `npm run lint` – 型情報付き ESLint + jsdoc + a11y ルール。
- `npm run typecheck` – プロジェクトリファレンス検証。
- `npm run format` / `npm run format:write` – Prettier チェック／整形と import 最適化。

## コーディングスタイルと命名規約
`.editorconfig`（LF, UTF-8, 2 spaces）と `.prettierrc.json`（セミコロン必須、ダブルクォート、最大 100 文字、import 順序）を遵守。ESLint は `@typescript-eslint/no-explicit-any` や `consistent-type-imports` を強制するため、戻り値型を明示し、`type` import はインラインで記述。コンポーネントは `PascalCase`、カスタムフックは `useCamelCase`。共有パッケージは `@codex/*` スコープで命名し、外部公開 API には JSDoc で振る舞いと入力制約を説明します。

## テストガイドライン
現状テストは未整備なので、機能追加時に `__tests__/` または実装直下へ `*.spec.ts` を追加してください。API 層の統合テストは Fastify の `light-my-request` を、UI は React Testing Library + Testing Library DOM を基本とします。CI が整うまでは `npm run lint` と `npm run typecheck` を必須ゲートにし、`npm run dev` での手動スモークを Pull Request 前に実施。新しいテストスクリプトを導入したら各ワークスペースの `package.json` と本ドキュメントを更新してください。

## コミットと Pull Request の指針
`.git` が含まれない配布形態ですが、共同作業時は Conventional Commits（例: `feat: add task filters`）を推奨します。コミットは単一責務に絞り、関連する Lint やテスト更新を同梱。Pull Request では背景、設計判断、関連 Issue、UI 変更のスクリーンショットまたは API レスポンス例を添付し、環境変数変更は `.env.example` 更新と併記します。

## 設定と環境変数
`.env.example` をコピーして各サービス用 `.env` を作成し、秘密情報はコミット禁止。フロントエンドは `NEXT_PUBLIC_API_BASE_URL` を参照し、API は `API_HOST`・`API_PORT`・`CORS_ORIGIN` を利用します。設定キーを追加・変更したら `.env.example` と `docs/` の関連ガイドを即時更新し、チーム全体でコンテキストを共有してください。
