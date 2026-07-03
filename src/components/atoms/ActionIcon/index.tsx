import type { ReactNode } from "react";
import { IconButton } from "@mui/material";

interface ActionIconProps {
  icon: ReactNode;
}

const ActionIcon = ({ icon }: ActionIconProps) => {
  return (
    <IconButton>
      {icon}
    </IconButton>
  );
};

export default ActionIcon;