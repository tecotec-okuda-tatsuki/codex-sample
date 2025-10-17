import type { TaskDTO } from "@codex/contracts";

export type TaskStatusMeta = {
  readonly value: TaskDTO["status"];
  readonly label: string;
  readonly description: string;
};

export const TASK_STATUS_META: TaskStatusMeta[] = [
  {
    value: "backlog",
    label: "バックログ",
    description: "まだ着手していないアイデアややること。"
  },
  {
    value: "in_progress",
    label: "作業中",
    description: "現在進行中のタスクです。集中して進めましょう。"
  },
  {
    value: "review",
    label: "レビュー",
    description: "レビュー待ち。ステークホルダーのフィードバックを集めましょう。"
  },
  {
    value: "completed",
    label: "完了",
    description: "出来上がったタスク。お疲れさまでした！"
  }
];

export const TASK_PRIORITY_LABEL: Record<TaskDTO["priority"], string> = {
  high: "高",
  medium: "中",
  low: "低"
};
