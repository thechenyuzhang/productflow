interface Task {
  status: string;
  estimatedHours: number | null;
}

export function taskSummary(tasks: readonly Task[]) {
  let done = 0;
  let hours = 0;
  let unestimated = 0;
  for (const task of tasks) {
    if (task.status === "done") done++;
    if (task.estimatedHours === null) unestimated++;
    else hours += task.estimatedHours;
  }
  return {
    count: tasks.length,
    estimate: hours + "h" + (unestimated ? " (" + unestimated + " unestimated)" : ""),
    progressPercent: tasks.length ? Math.round((done / tasks.length) * 100) : 0,
  };
}
