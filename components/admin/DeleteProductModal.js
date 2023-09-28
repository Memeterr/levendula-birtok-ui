import * as React from "react";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import EditNoteIcon from "@mui/icons-material/EditNote";
import DisabledByDefaultIcon from "@mui/icons-material/DisabledByDefault";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 500,
  bgcolor: "background.paper",
  borderRadius: "20px",
  boxShadow: 24,
  p: 4,
};

export default function DeleteProductModal({ product }) {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <div>
      <IconButton onClick={handleOpen} color={"secondary"} aria-label="edit">
        <DisabledByDefaultIcon />
      </IconButton>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Paper sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Termék megszüntetése
          </Typography>
          <Typography
            sx={{ mt: 2, mb: 1 }}
            id="modal-modal-title"
            variant="body2"
            component="h2"
          >
            Megszüntetés után a termék nem fog teljesen elveszni, csupán nem fog
            megjelenni az oldalon.
          </Typography>
          <Typography id="modal-modal-title" variant="body2" component="h2">
            Akkor használd ezt a funkciót, ha egy terméket átmenetileg ki akarsz
            vonni a forgalomból. Kesőbb ezt a terméket bármikor újra
            visszahozhatod.
          </Typography>
          <Button
            onClick={handleClose}
            sx={{ mt: 2 }}
            color="secondary"
            variant="contained"
            endIcon={<EditNoteIcon />}
          >
            Termék megszüntetése / aktiválása
          </Button>
        </Paper>
      </Modal>
    </div>
  );
}
