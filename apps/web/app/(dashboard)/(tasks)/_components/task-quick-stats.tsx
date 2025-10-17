import type { JSX } from "react";
import type { TaskDTO } from "@codex/contracts";
import { Card } from "@codex/ui";

export interface TaskQuickStatsProps {
  readonly tasks: TaskDTO[];
}

/**
 * High-level snapshot of workload distribution.
 */
export function TaskQuickStats({ tasks }: TaskQuickStatsProps): JSX.Element {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.status === "completed").length;
  const inProgress = tasks.filter((task) => task.status === "in_progress").length;
  const overdue = tasks.filter((task) => {
    if (!task.dueDate || task.status === "completed") {
      return false;
    }

    return new Date(task.dueDate).getTime() < Date.now();
  }).length;

  const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <StatsCard label="タスク総数" value={total} helper={`${completed} 件完了済み`} />
      <StatsCard
        label="進行中"
        value={inProgress}
        helper="チームで共有して進めましょう"
      />
      <StatsCard label="期限超過" value={overdue} tone={overdue > 0 ? "warning" : "neutral"} helper={overdue > 0 ? "優先的に対応が必要です" : "期限は順調です"} />
      <StatsCard
        label="完了率"
        value={`${completionRate}%`}
        helper="ベロシティの指標に活用しましょう"
      />
    </div>
  );
}

interface StatsCardProps {
  readonly label: string;
  readonly value: number | string;
  readonly helper: string;
  readonly tone?: "neutral" | "warning";
}

/**
 * Reusable stat presentation card component.
 */
function StatsCard({ label, value, helper, tone = "neutral" }: StatsCardProps): JSX.Element {
  return (
    <Card
      className="flex flex-col gap-2 border border-muted/30 bg-surface/80 p-5"
      role="status"
      aria-live="polite"
    >
      <span className="text-xs uppercase tracking-wide text-muted-foreground/70">{label}</span>
      <span
        className={tone === "warning" ? "text-2xl font-semibold text-amber-300" : "text-2xl font-semibold text-accent-foreground"}
      >
        {value}
      </span>
      <span className="text-xs text-muted-foreground/80">{helper}</span>
    </Card>
  );
}
