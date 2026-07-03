import { Paper, Typography } from "@mui/material";

const OfferCard = () => {
  return (
    <Paper
      sx={{
        height: 120,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 2,
        backgroundColor: "#EAEAEA",
      }}
    >
      <Typography variant="h2">
        40% OFF
      </Typography>
    </Paper>
  );
};

export default OfferCard;