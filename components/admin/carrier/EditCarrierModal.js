import * as React from "react";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import { TextField } from "@mui/material";
import Button from "@mui/material/Button";
import EditIcon from "@mui/icons-material/Edit";
import EditNoteIcon from "@mui/icons-material/EditNote";
import axios from "axios";
import { BASE_URL } from "../../../utils/const";
import { loadCarriers } from "../../../lib/load-cms";
import CircularProgress from "@mui/material/CircularProgress";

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

export default function EditCarrierModal({ product, setProducts }) {
  const [productId, setProductId] = React.useState(product.id);
  const [nameInput, setNameInput] = React.useState(product.name);
  const [uniqueNameInput, setUniqueNameInput] = React.useState(
    product.uniqueName,
  );
  const [priceInput, setPriceInput] = React.useState(product.price);

  const [loading, setLoading] = React.useState(false);

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);

  const handleClose = () => setOpen(false);

  const handleSumbit = () => {
    setLoading(true);
    const product = {
      name: nameInput,
      uniqueName: uniqueNameInput,
      price: priceInput,
    };

    axios
      .put(`${BASE_URL}/v1/update/carrier/${productId}`, product)
      .then(async (response) => {
        const loadedCarriers = await loadCarriers();
        setProducts(loadedCarriers);
        setOpen(false);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
        //TODO handle error
      });
  };

  const handleNameInputChange = (event) => {
    setNameInput(event.target.value);
  };
  const handleUniqueNameInputChange = (event) => {
    setUniqueNameInput(event.target.value);
  };
  const handlePriceInputChange = (event) => {
    setPriceInput(event.target.value);
  };

  return (
    <div>
      <IconButton onClick={handleOpen} color={"secondary"} aria-label="add">
        <EditIcon fontSize={"medium"} />
      </IconButton>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Paper sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Termék módosítása
          </Typography>

          <TextField
            fullWidth
            value={nameInput}
            onChange={handleNameInputChange}
            required
            margin="normal"
            id="name"
            label="Név"
          />

          <TextField
            required
            fullWidth
            value={uniqueNameInput}
            onChange={handleUniqueNameInputChange}
            margin="normal"
            id="uniqueName"
            label="Azonosító"
          />

          <TextField
            required
            fullWidth
            value={priceInput}
            onChange={handlePriceInputChange}
            margin="normal"
            id="price"
            label="Ár"
          />

          <Button
            onClick={handleSumbit}
            sx={{ mt: 2 }}
            color="secondary"
            variant="contained"
            endIcon={
              !loading ? <EditNoteIcon /> : <CircularProgress size={"20px"} />
            }
          >
            Szállítási mód módosítása
          </Button>
        </Paper>
      </Modal>
    </div>
  );
}
