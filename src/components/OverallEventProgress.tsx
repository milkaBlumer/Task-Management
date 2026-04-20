import React from "react";
import { Box, Typography } from "@mui/material";
import { Task } from "../models/task";

interface OverallEventProgressProps {
  tasks: Task[];
}

export const OverallEventProgress: React.FC<OverallEventProgressProps> = ({
  tasks,
}) => {
  const completedCount = tasks.filter((t) => t.status === "completed").length;
  const totalCount = tasks.length;
  const completionPercentage =
    totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <Box sx={{ mb: 3, width: "100%" }}>
      <Typography
        variant="h6"
        sx={{ fontWeight: 700, mb: 1, color: "#000", textAlign: "left" }}
      >
        📊 Overall Event Progress
      </Typography>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          textAlign: "left",
          gap: 2,
        }}
      >
        <Box sx={{ width: "28%", minWidth: 140, color: "#000" }}>
          Total Progress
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
                background: "linear-gradient(90deg,#ffd89b,#ff9a56)",
                width: `${completionPercentage}%`,
                transition: "width 400ms ease",
              }}
            />
          </Box>
        </Box>
        <Box sx={{ width: 120, textAlign: "right", color: "#333" }}>
          {completedCount} / <strong>{totalCount}</strong>
        </Box>
      </Box>
    </Box>
  );
};
