"use client";

import type { FormEvent, JSX } from "react";
import type { TaskCreateDTO } from "@codex/contracts";
import { Button, Input, Label, TextArea } from "@codex/ui";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useId, useMemo, useRef } from "react";

const PRIORITY_VALUES = ["high", "medium", "low"] as const satisfies ReadonlyArray<TaskCreateDTO["priority"]>;

const priorities: Array<{ value: TaskCreateDTO["priority"]; label: string }> = [
  { value: "high", label: "高" },
  { value: "medium", label: "中" },
  { value: "low", label: "低" }
];

export interface TaskCreateDialogProps {
  readonly open: boolean;
  readonly isSubmitting: boolean;
  readonly onSubmit: (payload: TaskCreateDTO) => void;
  readonly onOpenChange: (open: boolean) => void;
}

/**
 * Accessible create task dialog built on the native dialog element.
 */
export function TaskCreateDialog({ open, isSubmitting, onSubmit, onOpenChange }: TaskCreateDialogProps): JSX.Element {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    const handleCancel = (event: Event) => {
      event.preventDefault();
      onOpenChange(false);
    };

    dialog.addEventListener("cancel", handleCancel);
    return () => dialog.removeEventListener("cancel", handleCancel);
  }, [onOpenChange]);

  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>): void => {
      event.preventDefault();
      const form = event.currentTarget;
      const formData = new FormData(form);

      const titleEntry = formData.get("title");
      const descriptionEntry = formData.get("description");
      const priorityEntry = formData.get("priority");
      const dueEntry = formData.get("dueDate");

      const title = typeof titleEntry === "string" ? titleEntry.trim() : "";
      const description =
        typeof descriptionEntry === "string" && descriptionEntry.trim().length > 0
          ? descriptionEntry.trim()
          : undefined;

      const isPriority = (value: unknown): value is TaskCreateDTO["priority"] =>
        typeof value === "string" && (PRIORITY_VALUES as readonly string[]).includes(value);

      const priority: TaskCreateDTO["priority"] = isPriority(priorityEntry) ? priorityEntry : "medium";

      let dueDate: string | undefined;
      if (typeof dueEntry === "string" && dueEntry.trim().length > 0) {
        const parsedDueDate = new Date(dueEntry);
        if (!Number.isNaN(parsedDueDate.getTime())) {
          dueDate = parsedDueDate.toISOString();
        }
      }

      const payload: TaskCreateDTO = {
        title,
        priority,
        ...(description ? { description } : {}),
        ...(dueDate ? { dueDate } : {})
      };

      onSubmit(payload);
      form.reset();
    },
    [onSubmit]
  );

  const dialogClassName = useMemo<string>(
    () =>
      "w-full max-w-lg rounded-3xl border border-muted/40 bg-background/95 p-8 text-left text-sm shadow-2xl backdrop:bg-background/60 focus-visible:outline-none",
    []
  );

  return (
    <AnimatePresence>
      {open ? (
        <dialog
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
          ref={dialogRef}
          className={dialogClassName}
        >
          <motion.form
            method="dialog"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="flex flex-col gap-6"
          >
            <header className="space-y-1">
              <h3 id={titleId} className="text-lg font-semibold text-accent-foreground">
                新規タスクの作成
              </h3>
              <p id={descriptionId} className="text-xs text-muted-foreground/80">
                目的と期限を明確にしてチームに共有しましょう。
              </p>
            </header>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">タイトル</Label>
                <Input id="title" name="title" required placeholder="例: QA レビューの実施" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">詳細</Label>
                <TextArea
                  id="description"
                  name="description"
                  placeholder="背景や期待するアウトカムを記載してください。"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="priority">優先度</Label>
                  <select
                    id="priority"
                    name="priority"
                    defaultValue="medium"
                    className="h-10 w-full rounded-lg border border-muted bg-surface px-3 text-sm text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    {priorities.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dueDate">期限</Label>
                  <Input id="dueDate" name="dueDate" type="datetime-local" />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2">
              <Button intent="subtle" type="button" onClick={() => onOpenChange(false)}>
                キャンセル
              </Button>
              <Button type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>
                {isSubmitting ? "作成中…" : "タスクを作成"}
              </Button>
            </div>
          </motion.form>
        </dialog>
      ) : null}
    </AnimatePresence>
  );
}
