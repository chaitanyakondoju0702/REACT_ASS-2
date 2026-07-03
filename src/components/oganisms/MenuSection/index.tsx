import { Box, Typography } from "@mui/material";

import AddMenuCard from "../../molecules/AddMenuCard";
import MenuCard from "../../molecules/MenuCard";

import { menuSectionStyle } from "./styles";

const MenuSection = () => {
  return (
    <Box sx={menuSectionStyle}>

      <Typography variant="h5" mb={2}>
        Menu
      </Typography>

      <AddMenuCard />

      <MenuCard />
      <MenuCard />
      <MenuCard />

    </Box>
  );
};

export default MenuSection;