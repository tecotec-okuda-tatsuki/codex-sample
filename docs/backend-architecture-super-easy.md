# バックエンド超入門ガイド

## まずはイメージ
- バックエンド = レストランのキッチン。お客さん（フロントエンド）が注文した料理（データ処理）を作って返す場所です。
- このプロジェクトでは Fastify という高速なシェフが注文を受け取り、ドメインというレシピ集を見ながら料理を作ります。
- 料理の作り方や材料名を間違えないように、`@codex/contracts` が共通のチェックリスト（Zod スキーマ）を提供しています。

## レイヤー別の役割（店の中で誰が何をする？）
1. `packages/contracts` … 注文票。Zod で「どんな材料が必要か」「どんな形で出すか」を決めます。
2. `packages/domain` … 食材とレシピ。「Task」などのエンティティがここにあり、ビジネスルールを守ります。
3. `apps/api/src/application/use-cases` … 料理人。ユースケースがレシピを読み、リポジトリを呼び出して実際に調理します。
4. `apps/api/src/infrastructure` … キッチン設備。DI コンテナやリポジトリ実装（今はインメモリ）、環境変数の設定が入ります。
5. `apps/api/src/interfaces/http` … 注文窓口。Fastify ルートがリクエストを受け取り、Zod で内容チェックをしてから料理人に渡します。
6. `apps/api/src/main.ts` … 店を開けるスイッチ。環境変数を読み込み、コンテナとサーバーをまとめて起動します。

## データが動くときの流れ
1. フロントエンドが `POST /tasks` のようなリクエストを送る。
2. `apps/api/src/interfaces/http/routes/task.routes.ts` が注文を受け取り、`TaskCreateSchema` で内容を検品。
3. ルートは `CreateTaskUseCase`（料理人）を呼び出す。
4. ユースケースは `Task` エンティティを使ってビジネスルールを適用し、`TaskRepository`（倉庫）に保存を依頼。
5. 今は `InMemoryTaskRepository` が倉庫役で、アプリ起動中だけデータを持っています。将来データベースに変えたい場合はここを差し替えます。
6. できあがった `Task` は `toTaskDTO` で JSON に盛り付けられ、Fastify がレスポンスとして返します。

図にするとこんな感じです。

```
ブラウザ
  ↓ HTTP
Fastify ルート
  ↓ DTOでチェック
ユースケース
  ↓
ドメイン (Task)
  ↔ リポジトリ
  ↑
JSON にして返信
```

## 新規参入者チェックリスト：バックエンド実装フロー
1. **準備** — `cp .env.example .env` で環境変数を用意し、`npm install` のあと `npm run dev` で API(http://localhost:3333) を起動しておく。
2. **仕様を決める** — 必要な入出力を `packages/contracts/src/task.ts` などで Zod スキーマとして定義し、型とバリデーションをそろえる。
3. **ドメインを更新** — 新しいビジネスルールが必要なら `packages/domain` にエンティティやメソッドを追加。HTTP 層ではロジックを書かない。
4. **リポジトリを整える** — データの保存方法を変えたい場合は `TaskRepository` を実装し、必要に応じて `apps/api/src/infrastructure/repositories` に配置する。
5. **ユースケースを追加 or 変更** — `apps/api/src/application/use-cases` に処理をまとめ、リポジトリとドメインを組み合わせて完了させる。例: `UpdateTaskUseCase`。
6. **HTTP ルートを公開** — `apps/api/src/interfaces/http/routes` にルートを追加し、Zod スキーマでリクエストチェック、`toTaskDTO` のようなマッパーでレスポンスを作る。
7. **配線を完了する** — 新しいユースケースやリポジトリを `apps/api/src/infrastructure/container.ts` に登録し、Fastify から呼べるようにする。
8. **動作確認** — `npm run lint` と `npm run typecheck` を実行し、curl や Postman などでエンドポイントを叩いて期待どおりに動くか確かめる。ログにエラーが出たらメッセージを頼りに該当レイヤーを確認。
9. **共有する** — 変更内容と使い方を PR 説明や社内ノートにひと言でも残す。次に触る人が迷いません。

## よくあるカスタマイズのヒント
- 永続化を本番用にしたい → 新しい `TaskRepository` 実装を作り、`createContainer` で差し替えるだけ。ユースケースやルートはそのまま使えます。
- 別のリソースを扱いたい → `packages/domain` にエンティティとリポジトリ抽象を追加 → ユースケース → ルート → DTO の順で進めると整理しやすい。
- 共通バリデーションを増やしたい → `@codex/contracts` にスキーマを足すと、フロントとバックの両方で同じルールを共有できます。

## 困ったときは
- 実装を追うときは `apps/api/src/main.ts` → `apps/api/src/interfaces/http` → `apps/api/src/application` → `packages/domain` → `apps/api/src/infrastructure` の順で読むと迷いにくいです。
- Fastify のエラーハンドラは Zod のエラーを 400、ドメインエラーを 404 で返します。レスポンスが 500 ならログとユースケース内の処理を確認しましょう。
- 何か壊したかも？と思ったら `npm run typecheck` と `npm run lint` をまず実行。それでも詰まったらエラーメッセージと一緒にチームへ相談しましょう。
