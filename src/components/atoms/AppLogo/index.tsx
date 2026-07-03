import { Typography } from "@mui/material";

const AppLogo = () => {
  return (
    <Typography
      variant="h6"
      fontWeight="bold"
      sx={{
        backgroundColor: "white",
        borderRadius: 2,
        px: 3,
        py: 1,
        textAlign: "center",
      }}
    >
      Logo
    </Typography>
  );
};

export default AppLogo;