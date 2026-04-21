import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { AppDispatch, RootState } from "../../store";
import {
  fetchAdd,
  fetchGetTaskCategoeyById,
} from "../taskCategory/taskCategorySlice";
import { getAllTasks, fetchAddTask, updateTask } from "../task/taskSlice";
import { NavBar } from "../../../components/NavBar";
import {
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  TextField,
  Collapse,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
} from "@mui/material";
import TasksByCategoryChart from "../../../components/TasksByCategoryChart";
import { OverallEventProgress } from "../../../components/OverallEventProgress";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";

import { TaskCategoryEvent } from "../../../models/taskCategory";
import { Task } from "../../../models/task";
import { Status } from "../../../models/status";
import { Priority } from "../../../models/priority";

export const Event = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const currEvent = useSelector(
    (state: RootState) => state.eventDetails.eventDetails,
  );
  const taskCategories = useSelector(
    (state: RootState) => state.taskCategory.taskCategory,
  );
  const allTasks = useSelector((state: RootState) => state.task.tasks);

  const [taskCategoryDetails, setTaskCategoryDetails] =
    useState<TaskCategoryEvent>({
      id: 0,
      taskCategoryName: "",
      event: currEvent,
    });

  const [openCategoryId, setOpenCategoryId] = useState<number | null>(null);
  const [newTask, setNewTask] = useState<Task>({
    title: "",
    description: "",
    status: Status.to_do,
    priority: Priority.unimportant,
    deadline: new Date(),
    taskCategory: taskCategoryDetails,
  });
  const [isTaskDialogOpen, setIsTaskDialogOpen] = useState(false);
  const [isUpdateTaskOpen, setIsUpdateTaskOpen] = useState(false);
  const [isTaskCategoryOpen, setIsTaskCategoryOpen] = useState(false);

  const handleAddCategoryTask = async () => {
    try {
      setIsTaskCategoryOpen(false);
      setTaskCategoryDetails((prev) => ({ ...prev, taskCategoryName: "" }));
      await dispatch(fetchAdd(taskCategoryDetails)).unwrap();
    } catch (error) {
      console.error("Failed to add category:", error);
    }
  };

  const handleToggleCategory = (categoryId: number) => {
    setOpenCategoryId((prev) => (prev === categoryId ? null : categoryId));
  };

  const handleOpenTaskDialog = (category: TaskCategoryEvent) => {
    setNewTask((prev) => ({ ...prev, taskCategory: category }));
    setIsTaskDialogOpen(true);
  };

  const handleCloseTaskDialog = () => {
    setIsTaskDialogOpen(false);
    setNewTask({
      title: "",
      description: "",
      status: Status.to_do,
      priority: Priority.unimportant,
      deadline: new Date(),
      taskCategory: taskCategoryDetails,
    });
  };

  const handleAddTask = async () => {
    try {
      await dispatch(fetchAddTask(newTask)).unwrap();
      setIsTaskDialogOpen(false);
    } catch (error) {
      console.error("Failed to add task:", error);
    }
  };

  useEffect(() => {
    dispatch(fetchGetTaskCategoeyById(currEvent.id));
    dispatch(getAllTasks());
  }, [dispatch, currEvent]);

  const getEnumValues = (enumObj: object) => {
    return Object.keys(enumObj).filter((key) => isNaN(Number(key)));
  };

  // Helper function to get enum key from value
  const getStatusKey = (status: Status): string => {
    return Status[status] as string;
  };

  //^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);

  const handleOpenEditDialog = (task: Task) => {
    setTaskToEdit(task);
    setIsTaskDialogOpen(true);
  };

  const handleOpenUpdateTask = (task: Task) => {
    setTaskToEdit(task);
    setIsUpdateTaskOpen(true);
  };

  const handleCloseUpdateTask = () => {
    setIsUpdateTaskOpen(false);
    setNewTask({
      title: "",
      description: "",
      status: Status.to_do,
      priority: Priority.unimportant,
      deadline: new Date(),
      taskCategory: taskCategoryDetails,
    });
  };

  const handleUpdateTask = async () => {
    if (taskToEdit) {
      try {
        await dispatch(updateTask(taskToEdit)).unwrap();
        setIsUpdateTaskOpen(false);
        setTaskToEdit(null);
      } catch (error) {
        console.error("Failed to update task:", error);
      }
    }
  };

  return (
    <Box
      sx={{
        backgroundColor: "#fff",
        //minHeight: "100vh",
        p: 7,

        // width: "80%",
      }}
    >
      <NavBar />
      <br />
      <br />
      <Typography
        variant="h4"
        sx={{
          color: "#000",
          mb: 2,
          fontSize: "2rem",
          fontWeight: 700,
          // borderBottom: "2px solid #000",
          width: "fit-content",
          pb: 0.5,
        }}
      >
        {"✔️ "} {currEvent?.name || "Event Details"}
      </Typography>

      <Box sx={{ display: "flex", gap: 3, alignItems: "flex-start" }}>
        {/* Main content */}
        <Box sx={{ flex: 1 }}>
          {/* Overall Event Progress */}

          <Box sx={{ mb: 4, display: "flex", justifyContent: "flex-start" }}>
            <Button
              sx={{
                backgroundColor: "#000",
                color: "#fff",
                "&:hover": { backgroundColor: "#333" },
                textAlign: "left",
              }}
              onClick={() => setIsTaskCategoryOpen(true)}
            >
              ➕️ Add a Task Category
            </Button>

            <Dialog open={isTaskCategoryOpen}>
              <DialogTitle>Add Task Category</DialogTitle>
              <DialogContent>
                <TextField
                  sx={{ mt: 1, mb: 2 }}
                  variant="outlined"
                  label="Task Category Name"
                  margin="dense"
                  fullWidth
                  value={taskCategoryDetails.taskCategoryName}
                  onChange={(e) =>
                    setTaskCategoryDetails((prev) => ({
                      ...prev,
                      taskCategoryName: e.target.value,
                    }))
                  }
                />

                <Button
                  variant="contained"
                  onClick={handleAddCategoryTask}
                  sx={{
                    marginRight: "1vw",
                    backgroundColor: "#000",
                    color: "#fff",
                    "&:hover": { backgroundColor: "#333" },
                  }}
                >
                  submit
                </Button>
                <Button
                  sx={{
                    backgroundColor: "#fff",
                    color: "#000",
                    "&:hover": {
                      backgroundColor: "#eee",
                      borderColor: "blue",
                    },
                  }}
                  onClick={() => setIsTaskCategoryOpen(false)}
                >
                  Cancel
                </Button>
              </DialogContent>
            </Dialog>
            {/* </> */}
          </Box>

          {taskCategories.length > 0 ? (
            <Box>
              
              {taskCategories.map((category) => (
                <Box
                  key={category.id}
                  sx={{
                    my: 2,
                    border: "1px solid #000",
                    p: 2,
                    borderRadius: 2,
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Typography variant="h6" sx={{ color: "#000" }}>
                      {/* {"● "} */}
                      {"🟣 "}
                      {category.taskCategoryName}
                    </Typography>
                    <Box>
                      <Button
                        variant="outlined"
                        onClick={() => handleOpenTaskDialog(category)}
                        sx={{
                          backgroundColor: "#000",
                          color: "#fff",
                          borderColor: "#000",
                          marginRight: "0.7vw",

                          "&:hover": { backgroundColor: "#333" },
                        }}
                      >
                        ➕️ Add Task
                      </Button>
                      {/* <Button
                    variant="outlined"
                    onClick={() => handleToggleCategory(category.id)}
                    sx={{
                      borderColor: "#000",
                      color: "#000",
                      "&:hover": { backgroundColor: "#f0f0f0" },
                    }}
                  >
                    {openCategoryId === category.id
                      ? "Hide Tasks"
                      : "Show Tasks"}
                  </Button> */}
                      <Button
                        variant="outlined"
                        onClick={() => handleToggleCategory(category.id)}
                        sx={{
                          borderColor: "#000",
                          color: "#000",
                          "&:hover": { backgroundColor: "#f0f0f0" },
                        }}
                        startIcon={
                          openCategoryId === category.id ? (
                            <VisibilityOffIcon />
                          ) : (
                            <VisibilityIcon />
                          )
                        }
                      >
                        {openCategoryId === category.id
                          ? "Hide Tasks"
                          : "Show Tasks"}
                      </Button>
                    </Box>
                  </Box>
                  <Collapse
                    in={openCategoryId === category.id}
                    timeout="auto"
                    unmountOnExit
                  >
                    <TableContainer component={Paper} sx={{ mt: 2 }}>
                      <Table>
                        <TableHead>
                          <TableRow>
                            <TableCell sx={{ fontWeight: "bold" }}>
                              Title
                            </TableCell>
                            <TableCell sx={{ fontWeight: "bold" }}>
                              Description
                            </TableCell>
                            <TableCell sx={{ fontWeight: "bold" }}>
                              Status
                            </TableCell>
                            <TableCell sx={{ fontWeight: "bold" }}>
                              Priority
                            </TableCell>
                            <TableCell sx={{ fontWeight: "bold" }}>
                              Deadline
                            </TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {allTasks
                            .filter(
                              (task) => task?.taskCategory?.id === category.id,
                            )
                            .map((task) => (
                              <TableRow key={task.id}>
                                <TableCell>{task.title}</TableCell>
                                <TableCell>{task.description}</TableCell>
                                <TableCell
                                  sx={{
                                    color:
                                      task.status === "completed" //Status.completed
                                        ? "green"
                                        : task.status === "progress" //Status.progress
                                          ? "#ffeb3b"
                                          : task.status === "to_do" //Status.to_do
                                            ? "#ab003c"
                                            : "inherit",
                                    fontWeight: "bold",
                                  }}
                                >
                                  {task.status === Status.to_do
                                    ? "To Do"
                                    : task.status === Status.progress
                                      ? "In Progress"
                                      : task.status === Status.completed
                                        ? "Completed"
                                        : task.status}
                                </TableCell>
                                {/* <TableCell>{task.status}</TableCell> */}
                                {task.priority === "important" ? (
                                  <TableCell>✔️✔️</TableCell>
                                ) : (
                                  <TableCell>✔️</TableCell>
                                )}

                                <TableCell>
                                  {new Date(task.deadline).toLocaleDateString()}
                                </TableCell>

                                <Button
                                  variant="outlined"
                                  onClick={() => handleOpenUpdateTask(task)}
                                  sx={{
                                    borderColor: "#000",
                                    color: "#000",
                                    "&:hover": { backgroundColor: "#f0f0f0" },
                                  }}
                                >
                                  ✏️ Edit Task
                                </Button>
                              </TableRow>
                            ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </Collapse>
                </Box>
              ))}
            </Box>
          ) : (
            <Typography variant="body1" sx={{ color: "#000" }}>
              ❌ No task categories available
            </Typography>
          )}

          <Dialog open={isTaskDialogOpen} onClose={handleCloseTaskDialog}>
            <DialogTitle>➕️ Add New Task</DialogTitle>
            <DialogContent>
              <TextField
                margin="dense"
                label="Title"
                fullWidth
                value={newTask.title}
                onChange={(e) =>
                  setNewTask((prev) => ({ ...prev, title: e.target.value }))
                }
              />
              <TextField
                margin="dense"
                label="Description"
                fullWidth
                value={newTask.description}
                onChange={(e) =>
                  setNewTask((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
              />
              <FormControl fullWidth margin="dense">
                <InputLabel>Status</InputLabel>
                <Select
                  margin="dense"
                  label="Status"
                  fullWidth
                  value={newTask.status}
                  // value={getStatusKey(newTask.status)}
                  onChange={(e) =>
                    setNewTask((prev) => ({
                      ...prev,
                      status: e.target.value as Status,
                      //Status[e.target.value as keyof typeof Status],
                    }))
                  }
                >
                  {getEnumValues(Status).map((status) => (
                    <MenuItem key={status} value={status}>
                      {status}
                      {/* {status === "to_do"
                        ? "To Do"
                        : status === "progress"
                          ? "In Progress"
                          : status === "completed"
                            ? "Completed"
                            : status} */}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <FormControl fullWidth margin="dense">
                <InputLabel>Priority</InputLabel>
                <Select
                  margin="dense"
                  label="Priority"
                  fullWidth
                  value={newTask.priority}
                  onChange={(e) =>
                    setNewTask((prev) => ({
                      ...prev,
                      priority: e.target.value,
                    }))
                  }
                >
                  {getEnumValues(Priority).map((priority) => (
                    <MenuItem key={priority} value={priority}>
                      {priority}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <TextField
                margin="dense"
                label="Deadline"
                type="date"
                fullWidth
                InputLabelProps={{ shrink: true }}
                value={newTask.deadline}
                onChange={(e) =>
                  setNewTask((prev) => ({ ...prev, deadline: e.target.value }))
                }
              />
            </DialogContent>
            <DialogActions>
              <Button onClick={handleCloseTaskDialog}>Cancel</Button>
              <Button onClick={handleAddTask}>Add Task</Button>
            </DialogActions>
          </Dialog>
          {/* ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ */}
          <Dialog open={isUpdateTaskOpen} onClose={handleCloseUpdateTask}>
            <DialogTitle>📝 Edit Task</DialogTitle>
            <DialogContent>
              {taskToEdit && (
                <>
                  <TextField
                    margin="dense"
                    label="Title"
                    fullWidth
                    value={taskToEdit.title}
                    onChange={(e) =>
                      setTaskToEdit(
                        (prev) => prev && { ...prev, title: e.target.value },
                      )
                    }
                  />
                  <TextField
                    margin="dense"
                    label="Description"
                    fullWidth
                    value={taskToEdit.description}
                    onChange={(e) =>
                      setTaskToEdit(
                        (prev) =>
                          prev && { ...prev, description: e.target.value },
                      )
                    }
                  />
                  <FormControl fullWidth margin="dense">
                    <InputLabel>Status</InputLabel>
                    <Select
                      // value={taskToEdit ? getStatusKey(taskToEdit.status) : ""}
                      value={taskToEdit.status}
                      label="Status"
                      onChange={(e) =>
                        setTaskToEdit(
                          (prev) =>
                            prev && {
                              ...prev,
                              status: e.target.value as Status,
                              // Status[e.target.value as keyof typeof Status],
                            },
                        )
                      }
                    >
                      {getEnumValues(Status).map((status) => (
                        <MenuItem key={status} value={status}>
                          {status}
                          {/* {status === "to_do"
                            ? "To Do"
                            : status === "progress"
                              ? "In Progress"
                              : status === "completed"
                                ? "Completed"
                                : status} */}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                  <FormControl fullWidth margin="dense">
                    <InputLabel>Priority</InputLabel>
                    <Select
                      value={taskToEdit.priority}
                      label="Priority"
                      onChange={(e) =>
                        setTaskToEdit(
                          (prev) =>
                            prev && {
                              ...prev,
                              priority: e.target.value as Priority,
                            },
                        )
                      }
                    >
                      {getEnumValues(Priority).map((priority) => (
                        <MenuItem key={priority} value={priority}>
                          {priority}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                  <TextField
                    margin="dense"
                    label="Deadline"
                    type="date"
                    fullWidth
                    InputLabelProps={{ shrink: true }}
                    value={
                      taskToEdit.deadline
                        ? new Date(taskToEdit.deadline)
                            .toISOString()
                            .split("T")[0]
                        : ""
                    }
                    onChange={(e) =>
                      setTaskToEdit(
                        (prev) =>
                          prev && {
                            ...prev,
                            deadline: new Date(e.target.value),
                          },
                      )
                    }
                  />
                </>
              )}
            </DialogContent>
            <DialogActions>
              <Button onClick={handleCloseUpdateTask}>Cancel</Button>
              <Button onClick={handleUpdateTask}>Save Changes</Button>
            </DialogActions>
          </Dialog>
          <OverallEventProgress
            tasks={allTasks.filter(
              (t) => t?.taskCategory?.event?.id === currEvent?.id,
            )}
          />
          <TasksByCategoryChart />

          <Button
            variant="outlined"
            onClick={() => navigate("/HomePage")}
            sx={{
              mt: 4,
              borderColor: "#000",
              color: "#000",
              marginBottom: "3vw",
              "&:hover": { backgroundColor: "#f0f0f0" },
            }}
            startIcon={<KeyboardBackspaceIcon />}
          >
            Back To Home
          </Button>
        </Box>
      </Box>
    </Box>
  );
};
