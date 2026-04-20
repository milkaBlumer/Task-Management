import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#1a1a1a",
        color: "#fff",
        py: 6,
        mt: "auto",
        borderTop: "1px solid #333",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} sx={{ mb: 4 }}>
          {/* About Section */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              About Us
            </Typography>
            <Typography variant="body2" sx={{ color: "#aaa", lineHeight: 1.8 }}>
              We help you manage your tasks and events efficiently. Stay
              organized and productive with our platform.
            </Typography>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              Quick Links
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Link
                href="/HomePage"
                sx={{
                  color: "#aaa",
                  textDecoration: "none",
                  "&:hover": { color: "#fff" },
                }}
              >
                Home
              </Link>
              <Link
                href="/ShowAllEvents"
                sx={{
                  color: "#aaa",
                  textDecoration: "none",
                  "&:hover": { color: "#fff" },
                }}
              >
                Tasks
              </Link>
              <Link
                href="/ShowAllEvents"
                sx={{
                  color: "#aaa",
                  textDecoration: "none",
                  "&:hover": { color: "#fff" },
                }}
              >
                Events
              </Link>
            </Box>
          </Grid>

          {/* Support */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              Support
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Link
                href="mailto:milkablumer@gmail.com"
                sx={{
                  color: "#aaa",
                  textDecoration: "none",
                  "&:hover": { color: "#fff" },
                }}
              >
                Contact Us
              </Link>
              <Link
                href="#"
                sx={{
                  color: "#aaa",
                  textDecoration: "none",
                  "&:hover": { color: "#fff" },
                }}
              >
                FAQ
              </Link>
              <Link
                href="#"
                sx={{
                  color: "#aaa",
                  textDecoration: "none",
                  "&:hover": { color: "#fff" },
                }}
              >
                Privacy Policy
              </Link>
            </Box>
          </Grid>

          {/* Social Media */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              Follow Us
            </Typography>
            <Box sx={{ display: "flex", gap: 1 }}>
              <IconButton
                sx={{
                  color: "#aaa",
                  "&:hover": {
                    color: "#fff",
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                  },
                }}
              >
                <FacebookIcon />
              </IconButton>
              <IconButton
                sx={{
                  color: "#aaa",
                  "&:hover": {
                    color: "#fff",
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                  },
                }}
              >
                <TwitterIcon />
              </IconButton>
              <IconButton
                sx={{
                  color: "#aaa",
                  "&:hover": {
                    color: "#fff",
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                  },
                }}
              >
                <LinkedInIcon />
              </IconButton>
              <IconButton
                sx={{
                  color: "#aaa",
                  "&:hover": {
                    color: "#fff",
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                  },
                }}
              >
                <InstagramIcon />
              </IconButton>
            </Box>
          </Grid>
        </Grid>

        {/* Divider */}
        <Box sx={{ borderTop: "1px solid #333", pt: 3 }}>
          <Typography
            variant="body2"
            sx={{ color: "#888", textAlign: "center" }}
          >
            © {currentYear} Task Manager. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};
