"use client";

import { useEffect, useMemo, useState, type JSX } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Loader2, Plus } from "lucide-react";

import { Button } from "@codex/ui";
import type { TaskCreateDTO, TaskDTO } from "@codex/contracts";

import { createTask, deleteTask, listTasks, updateTask } from "../../../../lib/api-client";
import { TASK_STATUS_META } from "../../../../lib/task-metadata";
import { taskKeys } from "../../../../lib/query-keys";
import { TaskCreateDialog } from "./task-create-dialog";
import { TaskColumn } from "./task-column";
import { TaskEmptyState } from "./task-empty-state";
import { TaskQuickStats } from "./task-quick-stats";

type TaskColumnMap = Map<TaskDTO["status"], TaskDTO[]>;

/**
 * Kanban-style board aggregating all task interactions.
 */
export function TaskBoard(): JSX.Element {
  const [isDialogOpen, setDialogOpen] = useState(false);
  const queryClient = useQueryClient();

  const {
    data: response,
    isLoading,
    isFetching
  } = useQuery({
    queryKey: taskKeys.list(),
    queryFn: listTasks
  });

  const tasks: TaskDTO[] = response?.data ?? [];

  const groupedTasks: TaskColumnMap = useMemo(() => {
    const map: TaskColumnMap = new Map<TaskDTO["status"], TaskDTO[]>();

    TASK_STATUS_META.forEach(({ value }) => {
      map.set(value, [] as TaskDTO[]);
    });

    tasks.forEach((task) => {
      const bucket = map.get(task.status);
      if (bucket) {
        bucket.push(task);
      }
    });

    return map;
  }, [tasks]);

  const createTaskMutation = useMutation({
    mutationFn: (payload: TaskCreateDTO) => createTask(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: taskKeys.root });
      setDialogOpen(false);
      toast.success("タスクを作成しました。");
    },
    onError: (error) => {
      toast.error(error instanceof Error ? error.message : "タスクの作成に失敗しました。");
    }
  });

  const updateTaskMutation = useMutation({
    mutationFn: updateTask,
    onSuccess: (result) => {
      void queryClient.invalidateQueries({ queryKey: taskKeys.root });
      toast.success(`${result.data.title} を更新しました。`);
    },
    onError: (error) => {
      toast.error(error instanceof Error ? error.message : "タスクの更新に失敗しました。");
    }
  });

  const deleteTaskMutation = useMutation({
    mutationFn: deleteTask,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: taskKeys.root });
      toast.success("タスクを削除しました。");
    },
    onError: (error) => {
      toast.error(error instanceof Error ? error.message : "タスクの削除に失敗しました。");
    }
  });

  useEffect(() => {
    const handleKeydown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
      }

      if (!event.metaKey && !event.ctrlKey && event.key.toLowerCase() === "n") {
        setDialogOpen(true);
      }
    };

    window.addEventListener("keydown", handleKeydown);
    return () => window.removeEventListener("keydown", handleKeydown);
  }, []);

  if (isLoading) {
    return (
      <div className="flex min-h-[40vh] flex-col items-center justify-center gap-3 text-muted-foreground">
        <Loader2 className="h-6 w-6 animate-spin" aria-hidden />
        <p className="text-sm">タスクを読み込んでいます…</p>
      </div>
    );
  }

  if (!isLoading && tasks.length === 0) {
    return (
      <TaskEmptyState
        onCreateClick={() => setDialogOpen(true)}
        isBusy={createTaskMutation.isPending}
      />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <h2 className="text-2xl font-semibold text-accent-foreground">タスク管理</h2>
          <p className="text-sm text-muted-foreground">
            プロジェクトの進捗を俯瞰しながら次のアクションを決めましょう。
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button intent="primary" onClick={() => setDialogOpen(true)}>
            <Plus className="h-4 w-4" aria-hidden />
            新規タスク
          </Button>
          {isFetching ? (
            <span className="flex items-center gap-2 text-xs text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              更新中…
            </span>
          ) : null}
        </div>
      </div>

      <TaskQuickStats tasks={tasks} />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {TASK_STATUS_META.map((status) => (
          <TaskColumn
            key={status.value}
            statusMeta={status}
            tasks={groupedTasks.get(status.value) ?? []}
            onStatusChange={(id, nextStatus) =>
              updateTaskMutation.mutate({ id, status: nextStatus })
            }
            onDelete={(id) => deleteTaskMutation.mutate(id)}
            onAdvance={(task) => {
              const index = TASK_STATUS_META.findIndex((meta) => meta.value === task.status);
              const next = TASK_STATUS_META[index + 1];
              if (next) {
                updateTaskMutation.mutate({ id: task.id, status: next.value });
              }
            }}
          />
        ))}
      </div>

      <TaskCreateDialog
        open={isDialogOpen}
        onOpenChange={setDialogOpen}
        onSubmit={(payload) => createTaskMutation.mutate(payload)}
        isSubmitting={createTaskMutation.isPending}
      />
    </div>
  );
}
