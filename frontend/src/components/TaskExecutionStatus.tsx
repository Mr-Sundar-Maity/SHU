import React from "react";
import { useShu } from "../context/ShuContext";

export const TaskExecutionStatus: React.FC = () => {
  const { taskExecution: task, assistantState } = useShu();
  if (!task) return null;
  return (
    <section
      aria-label="Task execution"
      role="status"
      className="mt-3 rounded-lg border border-sky-400/30 p-2 text-xs text-sky-100 break-words"
    >
      <h3>
        {assistantState === "stopped"
          ? "Stop requested — waiting for task to exit"
          : "Executing approved task"}
      </h3>
      <p>Task: {task.taskId}</p>
      {task.step > 0 ? (
        <p>
          Step {task.step} / {task.totalSteps ?? "unknown"}: {task.tool} —{" "}
          {task.state}
        </p>
      ) : (
        <p>Starting task; waiting for the first step.</p>
      )}
    </section>
  );
};
