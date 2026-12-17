import { describe, expect, it } from "vitest";
import { taskSummary } from "../shared/taskSummary";

describe("estimates for the selected tasks", () => {
  const rows = [
    { status: "todo", estimatedHours: 3 },
    { status: "todo", estimatedHours: null },
    { status: "done", estimatedHours: 0 },
  ];

  it("uses the same filtered set for effort, count and completion", () => {
    expect(taskSummary(rows)).toEqual({
      count: 3, estimate: "3h (1 unestimated)", progressPercent: 33,
    });
    expect(taskSummary(rows.filter(t => t.status === "done"))).toEqual({
      count: 1, estimate: "0h", progressPercent: 100,
    });
  });

  it("handles an empty selection without a division by zero", () => {
    expect(taskSummary([])).toEqual({ count: 0, estimate: "0h", progressPercent: 0 });
  });
});
