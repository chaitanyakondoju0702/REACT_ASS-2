import { Box, Typography } from "@mui/material";

import RestaurantAvatar from "../../atoms/RestrauntAvatar";
import PrimaryButton from "../../atoms/PrimaryButton";

import { profileContainer } from "./styles";

const RestaurantProfile = () => {
  return (
    <Box sx={profileContainer}>

      <Box display="flex" gap={2}>

        <RestaurantAvatar />

        <Box>

          <Typography variant="h5">
            Bean Scene Cafe
          </Typography>

          <Typography>
            Hyderabad
          </Typography>

          <Typography color="text.secondary">
            Coffee • Desserts
          </Typography>

        </Box>

      </Box>

      <PrimaryButton text="Edit" />

    </Box>
  );
};

export default RestaurantProfile;