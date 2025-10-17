import type { JSX } from "react";
import { motion } from "framer-motion";
import { Inbox } from "lucide-react";

import { Button, Card } from "@codex/ui";

export interface TaskEmptyStateProps {
  readonly onCreateClick: () => void;
  readonly isBusy?: boolean;
}

/**
 * Empty state encouraging the user to create their first task.
 */
export function TaskEmptyState({ onCreateClick, isBusy }: TaskEmptyStateProps): JSX.Element {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto flex max-w-xl flex-col items-center gap-6 py-32 text-center"
    >
      <Card className="flex flex-col items-center gap-4 border border-dashed border-muted/40 bg-transparent p-10">
        <Inbox className="h-14 w-14 text-muted-foreground/60" aria-hidden />
        <div className="space-y-2">
          <h2 className="text-xl font-semibold text-accent-foreground">まだタスクがありません</h2>
          <p className="text-sm text-muted-foreground/80">
            新しいタスクを作成して、進捗と期限をスッキリ整理しましょう。
          </p>
        </div>
        <Button onClick={onCreateClick} disabled={isBusy}>
          はじめる
        </Button>
      </Card>
    </motion.div>
  );
}
