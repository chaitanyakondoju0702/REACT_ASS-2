import Box from "@mui/material/Box";

import HomeIcon from "@mui/icons-material/Home";
import ExploreIcon from "@mui/icons-material/Explore";
import AddBoxIcon from "@mui/icons-material/AddBox";
import QrCodeScannerIcon from "@mui/icons-material/QrCodeScanner";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import ReviewsIcon from "@mui/icons-material/Reviews";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import SettingsIcon from "@mui/icons-material/Settings";

import AppLogo from "../../atoms/AppLogo";
import SidebarItem from "../../molecules/SidebarItem";

import {
  sidebarStyle,
  logoContainer,
  menuContainer,
} from "./styles";

const Sidebar = () => {
  return (
    <Box sx={sidebarStyle}>

      <Box sx={logoContainer}>
        <AppLogo />
      </Box>

      <Box sx={menuContainer}>
        <SidebarItem icon={<HomeIcon />} text="Dashboard" />
        <SidebarItem icon={<ExploreIcon />} text="Explore" />
        <SidebarItem icon={<AddBoxIcon />} text="Create Post" />
        <SidebarItem icon={<QrCodeScannerIcon />} text="Scan Me" />
        <SidebarItem icon={<LocalOfferIcon />} text="Offers" />
        <SidebarItem icon={<ReviewsIcon />} text="My Reviews" />
        <SidebarItem icon={<BookmarkIcon />} text="Saved" />
        <SidebarItem icon={<SettingsIcon />} text="Settings" />
      </Box>

    </Box>
  );
};

export default Sidebar;