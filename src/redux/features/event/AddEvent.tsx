import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../store";
import { fetchAddEvent } from "./eventSlice";
// import { NavBar } from "../../../components/NavBar";
import { Container, TextField, Button, Typography, Box } from "@mui/material";
import { Event } from "../../../models/event";
// import { setEvent } from "./eventDetailSlice";
// import icon5 from "./../../../assets/איקון5.png";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
// import { Footer } from "../../../components/Footer";

export const AddEvent = () => {
  const [eventDetails, setEventDetails] = useState<Event>({
    id: 0,
    name: "",
    user: JSON.parse(localStorage.getItem("user") || "{}"),
  });

  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {}, [dispatch]);
  /*
   const handleAddCategoryTask = async () => {
      try {
        setIsTaskCategoryOpen(false);
        setTaskCategoryDetails((prev) => ({ ...prev, taskCategoryName: "" }));
        await dispatch(fetchAdd(taskCategoryDetails)).unwrap();
      } catch (error) {
        console.error("Failed to add category:", error);
      }
    };
  */

  const handleSubmit = async () => {
    const res = await dispatch(fetchAddEvent(eventDetails)).unwrap();
    if (res?.status === 201) {
      //await dispatch(setEvent(res.data));
      navigate("/Event");
    }
  };

  return (
    <Container
      maxWidth="sm"
      sx={{
        mt: 8,
        mb: 8,
        py: 5,
        backgroundColor: "#fff",
        boxShadow: 3,
        borderRadius: 3,
      }}
    >
      <Typography variant="h4" align="center" gutterBottom>
        Add New Event
      </Typography>
      <Typography
        variant="subtitle1"
        align="center"
        color="text.secondary"
        sx={{ mb: 3 }}
      >
        Add event details and keep your schedule under control.
      </Typography>

      <Box
        component="form"
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        <TextField
          fullWidth
          label="Event Name"
          variant="outlined"
          value={eventDetails.name}
          onChange={(e) =>
            setEventDetails({
              ...eventDetails,
              name: e.target.value,
            })
          }
          required
        />

        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
          <Button
            type="submit"
            variant="contained"
            sx={{
              flex: 1,
              backgroundColor: "black",
              "&:hover": { backgroundColor: "#333" },
            }}
            // onClick={() => navigate("/ShowAllEvents")}
          >
            ➕ Add Event
          </Button>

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
            // sx={{
            //   flex: 1,
            //   borderColor: "black",
            //   color: "black",
            //   "&:hover": { backgroundColor: "#f2f2f2" },
            // }}
            onClick={() => navigate("/HomePage")}
            startIcon={<KeyboardBackspaceIcon />}
          >
            Back
          </Button>
        </Box>
      </Box>

      {/* <Box sx={{ mt: 4, display: "flex", justifyContent: "center" }}>
        <Box
          component="img"
          src={icon5}
          alt="Icon"
          sx={{
            width: { xs: "180px", sm: "200px" },
            height: { xs: "180px", sm: "200px" },
            borderRadius: 2,
            boxShadow: 4,
            objectFit: "cover",
          }}
        />
      </Box> */}
    </Container>
  );
};
