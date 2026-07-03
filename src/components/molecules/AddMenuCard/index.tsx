import { Paper, Typography} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

const AddMenuCard = () => {
  return (
    <Paper
      elevation={3}
      sx={{
        padding: 3,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        marginBottom: 3,
      }}
    >
      <AddIcon fontSize="large" />

      <Typography variant="h5">
        Add
      </Typography>
    </Paper>
  );
};

export default AddMenuCard;