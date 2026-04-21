import { Outlet } from "react-router-dom";
import { NavBar } from "./NavBar";
import { Footer } from "./Footer";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";
import Box from "@mui/material/Box";

const AppLayout = () => {
  const showNavBar = useSelector((state: RootState) => state.navbar.showNavBar);
  const showFooter = useSelector((state: RootState) => state.footer.showFooter);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        paddingTop: "64px",
      }}
    >
      {showNavBar && <NavBar />}
      <Box sx={{ flex: 1 }}>
        <Outlet />
      </Box>
      {showFooter && <Footer />}
    </Box>
  );
};

export default AppLayout;
