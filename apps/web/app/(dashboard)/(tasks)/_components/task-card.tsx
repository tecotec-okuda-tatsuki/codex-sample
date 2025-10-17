import type { JSX } from "react";
import type { TaskDTO } from "@codex/contracts";
import { Badge, Button, Card } from "@codex/ui";
import { CheckCircle2, Clock, MoveRight, Trash2 } from "lucide-react";

import { formatDate } from "../../../../lib/date";
import { TASK_PRIORITY_LABEL } from "../../../../lib/task-metadata";

export interface TaskCardProps {
  readonly task: TaskDTO;
  readonly onStatusChange: (id: string, nextStatus: TaskDTO["status"]) => void;
  readonly onAdvance: () => void;
  readonly onDelete: (id: string) => void;
}

/**
 * Present a single task with metadata and quick actions.
 */
export function TaskCard({ task, onStatusChange, onAdvance, onDelete }: TaskCardProps): JSX.Element {
  const isCompleted = task.status === "completed";

  return (
    <Card
      className="group flex flex-col gap-3 border border-transparent transition-colors hover:border-accent/30 focus-within:border-accent/50"
      role="article"
      aria-label={`${task.title} (${TASK_PRIORITY_LABEL[task.priority]} 優先度)`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-3">
          <div>
            <h4 className="text-sm font-semibold text-accent-foreground">{task.title}</h4>
            {task.description ? (
              <p className="line-clamp-3 text-xs text-muted-foreground/80">{task.description}</p>
            ) : null}
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground/70">
            <Badge tone="neutral">{`優先度: ${TASK_PRIORITY_LABEL[task.priority]}`}</Badge>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" aria-hidden />
              期限: {formatDate(task.dueDate)}
            </span>
          </div>
        </div>
        <Button
          intent={isCompleted ? "subtle" : "secondary"}
          size="icon"
          aria-label={isCompleted ? "タスクを未完了に戻す" : "タスクを完了にする"}
          onClick={() => onStatusChange(task.id, isCompleted ? "in_progress" : "completed")}
        >
          <CheckCircle2 className={isCompleted ? "h-4 w-4 text-emerald-400" : "h-4 w-4"} aria-hidden />
        </Button>
      </div>

      <div className="flex items-center justify-between gap-2">
        <Button
          intent="secondary"
          size="sm"
          onClick={onAdvance}
          disabled={task.status === "completed"}
          aria-disabled={task.status === "completed"}
        >
          <MoveRight className="h-3 w-3" aria-hidden />
          次のステージへ
        </Button>
        <Button intent="subtle" size="sm" onClick={() => onDelete(task.id)}>
          <Trash2 className="h-3 w-3" aria-hidden />
          削除
        </Button>
      </div>
    </Card>
  );
}
