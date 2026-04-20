import "./styleComponents.css";
// import icon5 from "./../assets/איקון5.png";
import { NavBar } from "./NavBar";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../redux/store";
import { fetchEventsByUserId } from "../redux/features/event/eventSlice";
import { Box, Typography, Card, CardContent, Grid } from "@mui/material";
import EventIcon from "@mui/icons-material/Event";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import { useNavigate } from "react-router-dom";
import { Status } from "../models/status";

export const HomePage = () => {
  const userName = localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user")!)
    : null;
  const userId = localStorage.getItem("userId")
    ? parseInt(localStorage.getItem("userId")!)
    : null;
  const navigate = useNavigate();

  const dispatch = useDispatch<AppDispatch>();
  const events = useSelector((state: RootState) => state.event.event);
  const tasks = useSelector((state: RootState) => state.task.tasks);
  const invitations = useSelector((state: RootState) => state.invited.invited);

  let myUser: string = "user";
  if (userName) {
    myUser = userName.firstName;
  }

  // Get time-based greeting
  const getTimeGreeting = () => {
    const hour = new Date().getHours();
    console.log(hour);

    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  // Count stats
  const upcomingEvents = events?.length || 0;

  const pendingTasks =
    tasks?.filter((task) => task.status !== Status.completed).length || 0;

  const pendingInvitations = invitations?.length || 0;

  useEffect(() => {
    if (userName && userId) {
      dispatch(fetchEventsByUserId(userId));
    }
  }, [dispatch, userId, userName]);

  return (
    <>
      <NavBar></NavBar>

      <Box
        sx={{
          minHeight: "100vh",
          backgroundColor: "#fff",
          p: 7,
        }}
      >
        <Box
          sx={{
            maxWidth: "900px",
            mx: "auto",
            px: { xs: 2, sm: 3, md: 4 },
          }}
        >
          {/* Header Section */}
          <Box sx={{ mb: 6, textAlign: "center", color: "black" }}>
            <Typography variant="h4" sx={{ mb: 1 }}>
              Hi {myUser} 👋
            </Typography>
            <Typography variant="body1" sx={{ opacity: 0.9, color: "black" }}>
              Here's what's happening with your events and tasks today
            </Typography>
          </Box>

          {/* Profile Image */}
          {/* <Box sx={{ display: "flex", justifyContent: "center", mb: 6 }}>
            <Box
              component="img"
              src={icon5}
              alt="Special Animation"
              sx={{
                width: { xs: "200px", sm: "300px", md: "350px" },
                height: { xs: "200px", sm: "300px", md: "350px" },
                borderRadius: 3,
                boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
                animation: "pulse 5s infinite",
              }}
            />
          </Box> */}

          {/* Stats Dashboard */}
          <Grid container spacing={3} sx={{ mb: 6 }}>
            <Grid item xs={12} sm={6} md={4}>
              <Card
                sx={{
                  height: "100%",
                  background: "rgba(255, 255, 255, 0.95)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  transition: "transform 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-8px)",
                  },
                }}
              >
                <CardContent sx={{ textAlign: "center" }}>
                  <EventIcon sx={{ fontSize: 40, color: "#667eea", mb: 1 }} />
                  <Typography color="textSecondary" gutterBottom>
                    Upcoming Events
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    {upcomingEvents}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <Card
                sx={{
                  height: "100%",
                  background: "rgba(255, 255, 255, 0.95)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  transition: "transform 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-8px)",
                  },
                }}
              >
                <CardContent sx={{ textAlign: "center" }}>
                  <TaskAltIcon sx={{ fontSize: 40, color: "#f093fb", mb: 1 }} />
                  <Typography color="textSecondary" gutterBottom>
                    Pending Tasks
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    {pendingTasks}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <Card
                sx={{
                  height: "100%",
                  background: "rgba(255, 255, 255, 0.95)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  transition: "transform 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-8px)",
                  },
                }}
              >
                <CardContent sx={{ textAlign: "center" }}>
                  <PeopleAltIcon
                    sx={{ fontSize: 40, color: "#4facfe", mb: 1 }}
                  />
                  <Typography color="textSecondary" gutterBottom>
                    Invitations
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    {pendingInvitations}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Action Cards */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6} md={4}>
              <Card
                sx={{
                  height: "100%",
                  background: "rgba(255, 255, 255, 0.95)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: "0 15px 40px rgba(0, 0, 0, 0.2)",
                  },
                }}
                onClick={() => navigate("/AddEvent")}
              >
                <CardContent sx={{ textAlign: "center", py: 4 }}>
                  <EventIcon sx={{ fontSize: 48, color: "#667eea", mb: 2 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                    Create Event
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Plan and organize a new event
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <Card
                sx={{
                  height: "100%",
                  background: "rgba(255, 255, 255, 0.95)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: "0 15px 40px rgba(0, 0, 0, 0.2)",
                  },
                }}
                onClick={() => navigate("/ShowAllEvents")}
              >
                <CardContent sx={{ textAlign: "center", py: 4 }}>
                  <TaskAltIcon sx={{ fontSize: 48, color: "#f093fb", mb: 2 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                    View Tasks
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Check and manage your tasks
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <Card
                sx={{
                  height: "100%",
                  background: "rgba(255, 255, 255, 0.95)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: "0 15px 40px rgba(0, 0, 0, 0.2)",
                  },
                }}
                onClick={() => navigate("/invitations")}
              >
                <CardContent sx={{ textAlign: "center", py: 4 }}>
                  <PeopleAltIcon
                    sx={{ fontSize: 48, color: "#4facfe", mb: 2 }}
                  />
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                    Invitations
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Manage team invitations
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </>
  );
};
