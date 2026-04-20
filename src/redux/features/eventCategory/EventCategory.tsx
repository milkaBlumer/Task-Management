
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { AppDispatch, RootState } from "../../store";
import { fetchCategories } from "./eventCategorySlice";
import { EventCategory } from "../../../models/eventCategory";
import { useNavigate } from "react-router-dom";
import { NavBar } from "../../../components/NavBar";
import { Box, Typography, Button, Paper, Grid } from "@mui/material";

export const EventCategoryComponent = () => {
  const categories = useSelector(
    (state: RootState) => state.eventCategory.categories
  );

  const selectedCategory = useSelector(
    (state: RootState) => state.eventCategory.selectedCategory
  );

  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const tc = useSelector((state: RootState) => state.taskCategory.taskCategory);


  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch, tc]);

  const handleCategoryClick = (category: EventCategory) => {
    navigate("/AddEvent", { state: { category } });
  };

  return (
    <Box
      sx={{
        bgcolor: "white",
        color: "black",
        minHeight: "100vh",
        p: 3,
        marginTop: "10vh",
      }}
    >
      <NavBar />

      <Typography variant="h4" gutterBottom>
        Select an Event Category
      </Typography><br></br><br></br>

      <Grid container spacing={2}>
        {categories.map((category: EventCategory) => (
          <Grid item xs={12} sm={6} md={4} key={category.id}>
            <Paper
              sx={{
                bgcolor: "black",
                color: "white",
                p: 2,
                // width:"17vw",
                // height: "13vh",
                textAlign: "center",
                border: "3px solid white",
                transition: "transform 0.2s",
                "&:hover": {
                  transform: "scale(1.05)",
                  border: "3px solid blue",
                  bgcolor: "#222",

                },
              }}
              elevation={3}
            >
              <Typography variant="h6" gutterBottom>
                {category.event_name}
              </Typography>
              <Button
                variant="outlined"
                sx={{
                  color: "white",
                  borderColor: "white",
                  "&:hover": {
                    borderColor: "white",
                    bgcolor: "grey.800",
                  },
                }}
                onClick={() => handleCategoryClick(category)}
              >
                Select
              </Button>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {selectedCategory && (
        <Box mt={4}>
          <Typography variant="h6">
            Selected Category: {selectedCategory.event_name}
          </Typography>
        </Box>
      )}
    </Box>
  );
};
