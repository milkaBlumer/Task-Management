import React from "react";
import { Box, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";

const TasksByCategoryChart: React.FC = () => {
  const categories = useSelector(
    (state: RootState) => state.taskCategory.taskCategory,
  );
  const tasks = useSelector((state: RootState) => state.task.tasks);

  const data = categories.map((c) => {
    const total = tasks.filter((t) => t?.taskCategory?.id === c.id).length;
    const completed = tasks.filter(
      (t) => t?.taskCategory?.id === c.id && t.status === "completed",
    ).length;
    return { id: c.id, name: c.taskCategoryName, total, completed };
  });

  // compute width as completed / total (percentage); avoid divide-by-zero

  return (
    <Box sx={{ mb: 3, width: "100%" }}>
      <Typography
        variant="h6"
        sx={{ fontWeight: 700, mb: 1, color: "#000", textAlign: "left" }}
      >
        📊 Completed Tasks by Category
      </Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
        {data.map((d) => (
          <Box
            key={d.id}
            sx={{ display: "flex", 
                alignItems: "center", 
                textAlign: "left",
                gap: 2 }}
          >
            <Box sx={{ width: "28%", minWidth: 140, color: "#000" }}>
              {d.name}
            </Box>
            <Box sx={{ flex: 1 }}>
              <Box
                sx={{
                  background: "#eee",
                  height: 16,
                  borderRadius: 2,
                  overflow: "hidden",
                }}
              >
                <Box
                  sx={{
                    height: "100%",
                    background: "linear-gradient(90deg,#6a5acd,#00b894)",
                    width: `${d.total ? (d.completed / d.total) * 100 : 0}%`,
                    transition: "width 400ms ease",
                  }}
                />
              </Box>
            </Box>
            <Box sx={{ width: 120, textAlign: "right", color: "#333" }}>
              {d.completed} / <strong>{d.total}</strong>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default TasksByCategoryChart;
