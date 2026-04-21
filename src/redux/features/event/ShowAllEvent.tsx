import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { AppDispatch, RootState } from "../../store";
import { setEvent } from "../event/eventDetailSlice";
// import { NavBar } from "../../../components/NavBar";
import {
  Box,
  Button,
  Typography,
  Grid,
  Paper,
  Dialog,
  
  DialogContent,
} from "@mui/material";
import { Event } from "../../../models/event";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
// import { Footer } from "../../../components/Footer";
import { Container } from "@mui/system";
import { AddEvent } from "./AddEvent";

export const ShowAllEvents = () => {
  const allEvents = useSelector((state: RootState) => state.event.event);

  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const handleShowEvent = (eventDetails: Event) => {
    dispatch(setEvent(eventDetails));
    navigate("/Event");
  };

  const [addEvent, setAddEvent] = useState(false);

  useEffect(() => {}, []);

  return (
    <Box sx={{ bgcolor: "#f2f2f7", minHeight: "100vh", py: 10 }}>
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 4 } }}>
        {/*  */}

        <br />
        <br />
        <Typography variant="h4" gutterBottom>
          📅 Choose an Event
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          View and manage your event details. Click an event to see more
          information.
        </Typography>

        {allEvents?.length ? (
          <Grid container spacing={4}>
            {allEvents.map((eventName) => (
              <Grid item xs={12} sm={6} md={4} key={eventName?.id}>
                <Paper
                  elevation={5}
                  sx={{
                    p: 1,

                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    backgroundColor: "#212121",
                    color: "#fff",
                    transition: "transform 0.3s, box-shadow 0.3s",
                    "&:hover": {
                      transform: "translateY(-5px)",
                      boxShadow: "0px 12px 20px rgba(0, 0, 0, 0.4)",
                    },
                  }}
                >
                  <Typography variant="h6" sx={{ mb: 2 }}>
                    {eventName?.name}
                  </Typography>
                  {/* <Typography variant="body2" color="grey.300" sx={{ mb: 3 }}>
                    Event ID: {eventName?.id}
                  </Typography> */}

                  <Button
                    variant="outlined"
                    sx={{
                      color: "#fff",
                      borderColor: "#fff",
                      mt: "auto",
                      alignSelf: "center",
                      // alignItems: "center",

                      py: 1.2,
                      px: 3,
                      "&:hover": {
                        bgcolor: "rgba(255,255,255,0.1)",
                        borderColor: "#fff",
                      },
                    }}
                    onClick={() => handleShowEvent(eventName)}
                  >
                    👁️ View Event
                  </Button>
                </Paper>
              </Grid>
            ))}
          </Grid>
        ) : (
          <Box textAlign="center" mt={4}>
            <Typography variant="h6" gutterBottom>
              No events found. Add a new one!
            </Typography>
            {/* <Button
              sx={{
                color: "#000",
                borderColor: "#000",
                mt: "auto",
                alignSelf: "center",
                // alignItems: "center",

                py: 1.2,
                px: 3,
                "&:hover": {
                  bgcolor: "rgba(255,255,255,0.1)",
                  borderColor: "#fff",
                },
              }}
              //variant="contained"
              //color="primary"
              onClick={() => navigate("/AddEvent")}
            >
              ➕ Add Event
            </Button> */}
          </Box>
        )}

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 3,
            mt: 5,
            flexWrap: "wrap",
          }}
          textAlign="center"
          mt={5}
        >
          <Button
            variant="outlined"
            sx={{
              color: "#000",
              borderColor: "#000",
              mt: "auto",
              alignSelf: "center",
              // alignItems: "center",

              py: 1.2,
              px: 3,
              "&:hover": {
                bgcolor: "rgba(255,255,255,0.1)",
                borderColor: "#fff",
              },
            }}
            onClick={() => setAddEvent(true)}
          >
            + Add Event
          </Button>
          {/* {addEvent && <AddEvent />} */}
          <Dialog
            open={addEvent}
            onClose={() => setAddEvent(false)}
            fullWidth
            maxWidth="sm"
          >
            {/* <DialogTitle>Add Event</DialogTitle> */}

            <DialogContent>
              <AddEvent />
            </DialogContent>
          </Dialog>

          <Button
            variant="outlined"
            color="inherit"
            sx={{
              color: "#000",
              borderColor: "#000",
              mt: "auto",
              alignSelf: "center",
              // alignItems: "center",

              py: 1.2,
              px: 3,
              "&:hover": {
                bgcolor: "rgba(255,255,255,0.1)",
                borderColor: "#fff",
              },
            }}
            onClick={() => navigate("/HomePage")}
            startIcon={<KeyboardBackspaceIcon />}
          >
            Back to Home
          </Button>
        </Box>
      </Container>
    </Box>
  );
};
