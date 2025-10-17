import type { JSX } from "react";
import type { TaskDTO } from "@codex/contracts";
import { Card } from "@codex/ui";

import type { TaskStatusMeta } from "../../../../lib/task-metadata";
import { TaskCard } from "./task-card";

export interface TaskColumnProps {
  readonly statusMeta: TaskStatusMeta;
  readonly tasks: TaskDTO[];
  readonly onStatusChange: (id: string, nextStatus: TaskDTO["status"]) => void;
  readonly onDelete: (id: string) => void;
  readonly onAdvance: (task: TaskDTO) => void;
}

/**
 * Column grouping tasks by workflow status.
 */
export function TaskColumn({ statusMeta, tasks, onStatusChange, onDelete, onAdvance }: TaskColumnProps): JSX.Element {
  return (
    <section
      aria-labelledby={`column-${statusMeta.value}`}
      className="flex h-full flex-col gap-3 rounded-3xl border border-muted/30 bg-surface/60 p-4 backdrop-blur"
    >
      <header className="flex items-center justify-between gap-2">
        <div>
          <h3 id={`column-${statusMeta.value}`} className="text-sm font-semibold text-accent-foreground">
            {statusMeta.label}
          </h3>
          <p className="text-xs text-muted-foreground/80">{statusMeta.description}</p>
        </div>
        <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
          {tasks.length}
        </span>
      </header>

      <div className="flex flex-1 flex-col gap-3">
        {tasks.length > 0 ? (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onStatusChange={onStatusChange}
              onDelete={onDelete}
              onAdvance={() => onAdvance(task)}
            />
          ))
        ) : (
          <Card className="border border-dashed border-muted/40 bg-transparent p-4 text-xs text-muted-foreground/70">
            この列にはまだタスクがありません。
          </Card>
        )}
      </div>
    </section>
  );
}
