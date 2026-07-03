import { Box } from "@mui/material";

import ExploreIcon from "@mui/icons-material/Explore";
import AddIcon from "@mui/icons-material/Add";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import SettingsIcon from "@mui/icons-material/Settings";

import Sidebar from "../Sidebar";
import RestaurantProfile from "../RestaurantProfile";
import MenuSection from "../MenuSection";

import SearchInput from "../../atoms/SearchInput";
import RestaurantAvatar from "../../atoms/RestrauntAvatar";
import ActionIcon from "../../atoms/ActionIcon";
import OfferCard from "../../molecules/OfferCard";

import {
  rootStyle,
  contentStyle,
  topBarStyle,
  bottomSectionStyle,
} from "./styles";

const RestaurantDashboard = () => {
  return (
    <Box sx={rootStyle}>

      <Sidebar />

      <Box sx={contentStyle}>

     
        <Box sx={topBarStyle}>
          <SearchInput />

          <ActionIcon icon={<ExploreIcon />} />
          <ActionIcon icon={<AddIcon />} />
          <ActionIcon icon={<CameraAltIcon />} />
          <ActionIcon icon={<SettingsIcon />} />

          <RestaurantAvatar />
        </Box>

        <RestaurantProfile />

        <Box sx={bottomSectionStyle}>

          <MenuSection />

          <Box 
          flex={1}>
            <OfferCard />
            <OfferCard />
          </Box>

        </Box>

      </Box>

    </Box>
  );
};

export default RestaurantDashboard;