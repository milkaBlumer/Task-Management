import { useState } from "react";
import { fetchInvitedList, fetchLogin } from "./userSlice";
import { LoginUser } from "../../../models/user";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../store";
import { useNavigate } from "react-router-dom";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Paper,
  CircularProgress,
  Snackbar,
  Alert,
  Link,
  Stack,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";

export const Login = () => {
  const [userDetails, setUserDetails] = useState<LoginUser>({
    password: "",
    email: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const handleSubmit = async () => {
    if (!userDetails.email || !userDetails.password) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await dispatch(fetchLogin(userDetails)).unwrap();
      localStorage.setItem("user", JSON.stringify(res?.data));
      localStorage.setItem("userId", JSON.stringify(res?.data?.id));
      if (res?.status === 200) {
        dispatch(fetchInvitedList(res.data));
        navigate("/HomePage");
      } else if (res?.status === 401) {
        setError("The password is incorrect");
      } else {
        navigate("/Signup");
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : "Login failed. Please check your credentials.";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#fff",

        // background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        padding: 2,
      }}
    >
      <Container component="main" maxWidth="sm">
        <Paper
          elevation={10}
          sx={{
            padding: { xs: 3, sm: 4 },
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            borderRadius: 3,
            backgroundColor: "#ffffff",
            backdropFilter: "blur(10px)",
          }}
        >
          {/* Logo/Header */}
          <Box
            sx={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 2,
              boxShadow: "0 8px 16px rgba(102, 126, 234, 0.4)",
            }}
          >
            <Typography
              variant="h4"
              sx={{
                color: "#ffffff",
                fontWeight: "bold",
              }}
            >
              👤
            </Typography>
          </Box>

          {/* Title */}
          <Typography
            variant="h4"
            component="h1"
            sx={{
              fontWeight: "bold",
              color: "#333",
              marginBottom: 1,
              textAlign: "center",
            }}
          >
            Welcome Back
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: "#999",
              textAlign: "center",
              marginBottom: 3,
            }}
          >
            Please sign in to your account
          </Typography>

          {/* Error Alert */}
          {error && (
            <Alert severity="error" sx={{ width: "100%", marginBottom: 2 }}>
              {error}
            </Alert>
          )}

          {/* Form */}
          <Stack spacing={2} sx={{ width: "100%" }}>
            <TextField
              label="Email Address"
              variant="outlined"
              fullWidth
              type="email"
              value={userDetails.email}
              onChange={(e) =>
                setUserDetails({ ...userDetails, email: e.target.value })
              }
              disabled={loading}
              placeholder="you@example.com"
              sx={{
                "& .MuiOutlinedInput-root": {
                  backgroundColor: "#f5f5f5",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    backgroundColor: "#f0f0f0",
                  },
                  "&.Mui-focused": {
                    backgroundColor: "#ffffff",
                    "& fieldset": {
                      borderColor: "#667eea",
                      borderWidth: 2,
                    },
                  },
                },
              }}
            />

            <TextField
              label="Password"
              variant="outlined"
              fullWidth
              type={showPassword ? "text" : "password"}
              value={userDetails.password}
              onChange={(e) =>
                setUserDetails({ ...userDetails, password: e.target.value })
              }
              disabled={loading}
              placeholder="Enter your password"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={handleClickShowPassword}
                      edge="end"
                      disabled={loading}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  backgroundColor: "#f5f5f5",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    backgroundColor: "#f0f0f0",
                  },
                  "&.Mui-focused": {
                    backgroundColor: "#ffffff",
                    "& fieldset": {
                      borderColor: "#667eea",
                      borderWidth: 2,
                    },
                  },
                },
              }}
            />

            {/* Sign In Button */}
            <Button
              onClick={handleSubmit}
              variant="contained"
              fullWidth
              disabled={loading}
              sx={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                color: "#ffffff",
                padding: "12px",
                fontSize: "16px",
                fontWeight: "bold",
                borderRadius: 2,
                textTransform: "none",
                boxShadow: "0 4px 12px rgba(102, 126, 234, 0.4)",
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: "0 6px 20px rgba(102, 126, 234, 0.6)",
                },
                "&:disabled": {
                  background: "#ccc",
                  color: "#666",
                },
              }}
            >
              {loading ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                "Sign In"
              )}
            </Button>
          </Stack>

          {/* Divider */}
          <Box sx={{ width: "100%", my: 2, textAlign: "center" }}>
            <Typography variant="body2" sx={{ color: "#999" }}>
              Don't have an account?{" "}
              <Link
                component="span"
                onClick={() => navigate("/Signup")}
                sx={{
                  color: "#667eea",
                  fontWeight: "bold",
                  cursor: "pointer",
                  textDecoration: "none",
                  "&:hover": {
                    textDecoration: "underline",
                  },
                }}
              >
                Sign Up
              </Link>
            </Typography>
          </Box>
        </Paper>
      </Container>

      {/* Snackbar for error feedback */}
      <Snackbar
        open={Boolean(error)}
        autoHideDuration={6000}
        onClose={() => setError("")}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      />
    </Box>
  );
};
