import * as React from "react";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import AddIcon from "@mui/icons-material/Add";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import { TextField } from "@mui/material";
import Button from "@mui/material/Button";
import PlaylistAddIcon from "@mui/icons-material/PlaylistAdd";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  borderRadius: "20px",
  boxShadow: 24,
  p: 4,
};

export default function AddProductModal() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <Paper>
      <IconButton onClick={handleOpen} color={"secondary"} aria-label="add">
        <AddIcon fontSize={"medium"} />
      </IconButton>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Paper sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Termék hozzáadása
          </Typography>
          <TextField fullWidth required margin="normal" id="name" label="Név" />
          <TextField
            required
            fullWidth
            margin="normal"
            id="uniqueName"
            label="Azonosító"
          />
          <TextField required fullWidth margin="normal" id="price" label="Ár" />
          <TextField
            required
            fullWidth
            margin="normal"
            id="quantity"
            label="Készleten lévő darabszám"
          />
          <Button
            onClick={handleClose}
            sx={{ mt: 2 }}
            color="secondary"
            variant="contained"
            endIcon={<PlaylistAddIcon />}
          >
            Termék felvétele
          </Button>
        </Paper>
      </Modal>
    </Paper>
  );
}
