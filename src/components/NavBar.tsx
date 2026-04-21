import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../redux/store";
import { useNavigate } from "react-router-dom";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import AccountCircle from "@mui/icons-material/AccountCircle";
import logo from "../assets/איקון5.png";
import { logout } from "../redux/features/users/userSlice";
//import VisibilityIcon from "@mui/icons-material/Visibility";

export const NavBar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const showNavBar = useSelector((state: RootState) => state.navbar.showNavBar);

  if (!showNavBar) return null;

  const handleHome = () => {
    navigate("/HomePage");
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  let myUser: string = "user";
  try {
    const userJson = localStorage.getItem("user");
    if (userJson && userJson !== "undefined" && userJson !== "null") {
      const userName = JSON.parse(userJson);
      if (userName?.firstName) {
        myUser = userName.firstName;
      }
    }
  } catch (error) {
    console.error("Error parsing user from localStorage:", error);
    localStorage.removeItem("user");
  }

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="fixed"
        sx={{
          backgroundColor: "black",
          top: 0,
          left: 0,
          right: 0,
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "flex-start", // כל האלמנטים בשורה אחת מהתחלה
            alignItems: "center", // מוודא שהאלמנטים במרכז האנכי
            flexWrap: "nowrap", // מונע מעבר לשורה הבאה
            paddingLeft: "2vw",
            paddingRight: "2vw",
          }}
        >
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Box
            sx={{
              display: "flex",

              flexWrap: "nowrap", // כל הכפתורים בשורה אחת
              paddingLeft: "2vw",
              paddingRight: "2vw",
            }}
          >
            <img
              src={logo}
              onClick={handleHome}
              style={{
                width: "50px", // רוחב הלוגו
                height: "50px", // גובה הלוגו
                borderRadius: "50%", // פינות מעוגלות
                objectFit: "cover", // שמירה על פרופורציות
                marginRight: "1rem", // מרווח ימני בין הלוגו לאלמנטים האחרים
              }}
            />
            <Typography
              variant="h6"
              component="div"
              sx={{
                flexGrow: 1,
                paddingLeft: "3vw",
                paddingRight: "3vw",
                paddingTop: "1vh",
              }}
            >
              Event Tasks Management
            </Typography>
            <Typography
              variant="h6"
              component="div"
              sx={{
                flexGrow: 1,
                paddingLeft: "2vw",
                paddingRight: "2vw",
                paddingTop: "1vh",
              }}
            >
              {"Welcome, " + myUser + " 😃"}
            </Typography>

            {/* <button
              onClick={() => {
                navigate("/AddEvent");
              }}
              style={{
                color: "#fff",
                backgroundColor: "transparent",
                fontSize: "16px",

                marginLeft: "2vw",
                marginRight: "2vw",
                transition: "border-color 0.3s ease",
              }}
            >
              ➕️ Add Event
            </button> */}

            <button
              onClick={() => {
                navigate("/ShowAllEvents");
              }}
              style={{
                color: "#fff",
                backgroundColor: "transparent",
                fontSize: "16px",

                marginLeft: "2vw",
                marginRight: "2vw",
                transition: "background-color 0.3s ease",
                cursor: "pointer",
              }}
            >
              👁️ Show my events
            </button>
            {/* sx={{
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
          }} */}

            {/* <button
              onClick={() => {
                navigate("/Invited");
              }}
              style={{
                color: "#fff",
                backgroundColor: "transparent",
                fontSize: "16px",
                cursor: "pointer",
  
                marginLeft: "2vw",
                marginRight: "2vw",
            
                transition: "border-color 0.3s ease",

              }}
            >
              My email list
            </button> */}

            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleLogout}
              color="inherit"
              sx={{
                position: "absolute", // מיקום מוחלט
                right: "1vw",
              }}
            >
              <AccountCircle />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  );
};
