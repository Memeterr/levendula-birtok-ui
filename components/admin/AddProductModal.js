import * as React from "react";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import AddIcon from "@mui/icons-material/Add";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import { FormControl, InputLabel, Select, TextField } from "@mui/material";
import Button from "@mui/material/Button";
import PlaylistAddIcon from "@mui/icons-material/PlaylistAdd";
import MenuItem from "@mui/material/MenuItem";
import axios from "axios";
import { BASE_URL } from "../../utils/const";
import { loadProducts } from "../../lib/load-cms";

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

export default function AddProductModal({ categories, setProducts }) {
  const [nameInput, setNameInput] = React.useState("");
  const [uniqueNameInput, setUniqueNameInput] = React.useState("");
  const [quantityInput, setQuantityInput] = React.useState("");
  const [priceInput, setPriceInput] = React.useState("");
  const [categoryInput, setCategoryInput] = React.useState("");

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const handleSubmit = () => {
    const product = {
      name: nameInput,
      uniqueName: uniqueNameInput,
      price: priceInput,
      quantity: quantityInput,
      category: categoryInput,
    };

    axios
      .post(`${BASE_URL}/v1/add/product`, product)
      .then(async (response) => {
        setProducts(await loadProducts());
        setOpen(false);
      })
      .catch((error) => {
        console.log(error);
        //TODO handle error
      });
  };

  const handleCategoryChange = (event) => setCategoryInput(event.target.value);

  const handleQuantityInputChange = (event) => {
    setQuantityInput(event.target.value);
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
            value={uniqueNameInput}
            onChange={handleUniqueNameInputChange}
            fullWidth
            margin="normal"
            id="uniqueName"
            label="Azonosító"
          />
          <TextField
            required
            value={priceInput}
            onChange={handlePriceInputChange}
            fullWidth
            margin="normal"
            id="price"
            label="Ár"
          />
          <TextField
            required
            value={quantityInput}
            onChange={handleQuantityInputChange}
            fullWidth
            margin="normal"
            id="quantity"
            label="Készleten lévő darabszám"
          />
          <FormControl fullWidth sx={{ mt: 2 }}>
            <InputLabel id="carrier-label">Kategória</InputLabel>
            <Select
              labelId="carrier-label"
              id="carrier-select"
              value={categoryInput}
              label="Szállítási mód"
              onChange={handleCategoryChange}
            >
              {categories.map((item) => (
                <MenuItem
                  // onChange={handleCarrierChange}
                  key={item.id}
                  value={item.name}
                >
                  {item.displayName}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <Button
            onClick={handleSubmit}
            sx={{ mt: 3 }}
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
