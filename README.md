# Codex Tasks

TypeScript・Next.js・Fastify を中心に構築したモノレポ構成のタスク管理アプリです。クリーンアーキテクチャを採用したバックエンド、アクセシブルでモダンなダーク UI、そしてフロント／バック間で共有できる契約（DTO）やドメインレイヤーを備えています。

## プロジェクト構成

- `apps/web` – Next.js 14 (App Router) によるフロントエンド。ルートグループとプライベートフォルダで画面単位のコンポーネントを整理。
- `apps/api` – Fastify ベースの HTTP API。クリーンアーキテクチャでレイヤリングされ、Zod によるバリデーションを実装。
- `packages/contracts` – バックエンド／フロントエンドで共有する Zod DTO 定義。
- `packages/domain` – タスクエンティティとリポジトリ抽象を含むドメイン層。
- `packages/ui` – ダークテーマ対応のアクセシブルな UI コンポーネント群。

## セットアップ

```bash
npm install
npm run dev         # API は http://localhost:3333、Web は http://localhost:3000 で起動
```

`.env.example` をコピーして環境変数を設定してください。フロントエンドは `NEXT_PUBLIC_API_BASE_URL`、バックエンドは `API_PORT`・`API_HOST`・`CORS_ORIGIN` を利用します。

## 利用可能なスクリプト3

- `npm run lint` – JS Doc・アクセシビリティ・TypeScript を含む厳密な ESLint チェック。
- `npm run typecheck` – モノレポ全体の TypeScript プロジェクトリファレンス検証。
- `npm run format` – Prettier によるフォーマット検証（インポート順序も統一）。

## アーキテクチャのポイント

- **バックエンド**: `application/use-cases` でユースケースを定義し、`infrastructure` で依存を解決。Fastify で公開するルートは Zod による入力チェックと共通 DTO を通じたレスポンス整形を行います。
- **フロントエンド**: React Query と `lib/api-client.ts` で API 通信を抽象化。Zod のスキーマを再利用することで実行時／ビルド時の整合性を確保しています。ダークテーマとアクセシビリティに配慮したデザインを Tailwind トークンで統一。
- **共通パッケージ**: ドメインロジック・契約・UI を切り出すことで、サービス間の再利用性と保守性を高めています。

より詳細な構成については `docs/architecture.md` を参照してください。
