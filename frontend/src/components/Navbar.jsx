import { AppBar, Toolbar, Typography, Box } from "@mui/material";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";

export default function Navbar() {
  return (
    <AppBar
      position="static"
      elevation={2}
      sx={{
        backgroundColor: "#1976d2",
      }}
    >
      <Toolbar>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            width: "100%",
          }}
        >
          <LocalHospitalIcon sx={{ mr: 2, fontSize: 32 }} />

          <Typography
            variant="h5"
            sx={{
              fontWeight: "bold",
              flexGrow: 1,
              textAlign: "center",
              mr: 5,
            }}
          >
            AI-First CRM HCP Module
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
}