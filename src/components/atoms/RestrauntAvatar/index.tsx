import { Avatar } from "@mui/material";

interface RestaurantAvatarProps {
  src?: string;
}

const RestaurantAvatar = ({ src }: RestaurantAvatarProps) => {
  return (
    <Avatar
      src={src}
      sx={{
        width: 70,
        height: 70,
      }}
    />
  );
};

export default RestaurantAvatar;