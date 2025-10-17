import { Suspense, type JSX } from "react";
import { Loader2 } from "lucide-react";

import { TaskBoard } from "./_components/task-board";

/**
 * メインのタスク管理画面。
 */
export default function DashboardTasksPage(): JSX.Element {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[50vh] items-center justify-center text-muted-foreground">
          <Loader2 className="h-6 w-6 animate-spin" aria-hidden />
          <span className="sr-only">読み込み中</span>
        </div>
      }
    >
      <TaskBoard />
    </Suspense>
  );
}
