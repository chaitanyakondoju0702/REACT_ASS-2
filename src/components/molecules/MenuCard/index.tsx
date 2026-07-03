import { Paper, Box, Typography } from "@mui/material";
import RestaurantAvatar from "../../atoms/RestrauntAvatar";
import EditIcon from "@mui/icons-material/Edit";

const MenuCard = () => {
  return (
    <Paper
      elevation={3}
      sx={{
        padding: 2,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 2,
      }}
    >
      <Box
        sx={{
          display: "flex",
          gap: 2,
          alignItems: "center",
        }}
      >
        <RestaurantAvatar />

        <Box>
          <Typography fontWeight="bold">
            Caramel Macchiato
          </Typography>

          <Typography variant="body2">
            ⭐ 3.8
          </Typography>

          <Typography variant="body2">
            ₹400
          </Typography>
        </Box>
      </Box>

      <EditIcon />
    </Paper>
  );
};

export default MenuCard;