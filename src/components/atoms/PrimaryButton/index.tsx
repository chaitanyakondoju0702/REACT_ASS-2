import { Button } from "@mui/material";

interface PrimaryButtonProps {
  text: string;
}

const PrimaryButton = ({ text }: PrimaryButtonProps) => {
  return (
    <Button
      variant="contained"
      sx={{
        borderRadius: 5,
        textTransform: "none",
        backgroundColor: "#FFD18C",
        color: "black",
      }}
    >
      {text}
    </Button>
  );
};

export default PrimaryButton;