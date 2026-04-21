import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../store";
import { fetchCreate } from "./userSlice";
import { User } from "../../../models/user";
import { useNavigate } from "react-router-dom";
import { hideNavBar, showNavBar } from "../../../components/navbarSlice";
import { hideFooter, showFooter } from "../../../components/footerSlice";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Paper,
  Snackbar,
  Alert,
  Link,
  Stack,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";

export const Signup = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(hideNavBar());
    dispatch(hideFooter());
    return () => {
      dispatch(showNavBar());
      dispatch(showFooter());
    };
  }, [dispatch]);
  // useEffect(()=>{

  // },[])

  const [userDetails, setUserDetails] = useState<User>({
    id: -1,
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async () => {
    if (
      !userDetails.firstName ||
      !userDetails.lastName ||
      !userDetails.email ||
      !userDetails.password
    ) {
      setError("Please fill in all fields");
      return;
    }

    if (!isValidEmail(userDetails.email)) {
      setError("Invalid email format. Please enter a valid email.");
      return;
    }

    if (userDetails.password.length < 6) {
      setError("Password must be at least 6 characters long");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await dispatch(fetchCreate(userDetails)).unwrap();
      console.log(res);

      if (res?.status === 201) {
        localStorage.setItem("user", JSON.stringify(res?.data));
        localStorage.setItem("userId", JSON.stringify(res?.data?.id));
        navigate("/HomePage");
      } else {
        setError("An error occurred. Please try again.");
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Signup failed. Please try again.";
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
              ✨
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
            Create Account
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: "#999",
              textAlign: "center",
              marginBottom: 3,
            }}
          >
            Join us today and get started
          </Typography>

          {/* Error Alert */}
          {error && (
            <Alert severity="error" sx={{ width: "100%", marginBottom: 2 }}>
              {error}
            </Alert>
          )}

          {/* Form */}
          <Stack spacing={2} sx={{ width: "100%" }}>
            {/* First Name and Last Name on same row */}
            <Box sx={{ display: "flex", gap: 1.5 }}>
              <TextField
                label="First Name"
                variant="outlined"
                fullWidth
                value={userDetails.firstName}
                onChange={(e) =>
                  setUserDetails({ ...userDetails, firstName: e.target.value })
                }
                disabled={loading}
                placeholder="John"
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
                label="Last Name"
                variant="outlined"
                fullWidth
                value={userDetails.lastName}
                onChange={(e) =>
                  setUserDetails({ ...userDetails, lastName: e.target.value })
                }
                disabled={loading}
                placeholder="Doe"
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
            </Box>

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
              placeholder="At least 6 characters"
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

            {/* Sign Up Button */}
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
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  Creating...
                </Box>
              ) : (
                "Sign Up"
              )}
            </Button>
          </Stack>

          {/* Login Link */}
          <Box sx={{ width: "100%", my: 2, textAlign: "center" }}>
            <Typography variant="body2" sx={{ color: "#999" }}>
              Already have an account?{" "}
              <Link
                component="span"
                onClick={() => navigate("/")}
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
                Sign In
              </Link>
            </Typography>
          </Box>
        </Paper>
      </Container>

      {/* Snackbar for error feedback */}
      <Snackbar
        open={Boolean(error)}
        autoHideDuration={6000}
        onClose={() => setError(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      />
    </Box>
  );
};
