import { Box, Typography } from "@mui/material";
import type { ReactNode } from "react";

interface SidebarItemProps {
  icon: ReactNode;
  text: string;
}

const SidebarItem = ({ icon, text }: SidebarItemProps) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 2,
        padding: 1.5,
        cursor: "pointer",
      }}
    >
      {icon}

      <Typography>{text}</Typography>
    </Box>
  );
};

export default SidebarItem;