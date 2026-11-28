"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { dailyTasks } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { CheckCircle2, FileText, HelpCircle, PlayCircle, Sparkles } from "lucide-react";
import Link from "next/link";

const typeIcons: Record<string, React.ElementType> = {
  quiz: HelpCircle,
  video: PlayCircle,
  reading: FileText,
  project: CheckCircle2,
};

const priorityStyles: Record<string, string> = {
  high: "bg-destructive/10 text-destructive border-destructive/20",
  medium: "bg-warning/10 text-warning-foreground border-warning/20",
  low: "bg-secondary text-muted-foreground border-border",
};

export function DailyTasks() {
  return (
    <Card className="border-border/50">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <CardTitle className="flex items-center gap-2 text-base font-semibold text-foreground">
          <Sparkles className="h-4 w-4 text-primary" />
          Рекомендованные задания
        </CardTitle>
        <Badge variant="secondary" className="text-xs font-medium">Сегодня</Badge>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {dailyTasks.map((task) => {
          const Icon = typeIcons[task.type] || CheckCircle2;
          const query = encodeURIComponent(`Help me with: ${task.title}`);
          return (
            <Link
              key={task.id}
              href={`/assistant?q=${query}`}
              className="group flex items-center gap-3 rounded-xl border border-border/50 bg-secondary/30 p-3 transition-all hover:border-primary/20 hover:bg-secondary/60 min-w-0"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Icon className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1 overflow-hidden min-w-0">
                <p className="min-w-0 truncate text-sm font-medium text-foreground">{task.title}</p>
                <p className="min-w-0 truncate text-xs text-muted-foreground">{task.course}</p>
              </div>
              <Badge variant="outline" className={cn("text-xs shrink-0", priorityStyles[task.priority])}>
                {task.dueTime}
              </Badge>
            </Link>
          );
        })}
      </CardContent>
    </Card>
  );
}
