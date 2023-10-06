import * as React from "react";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import { FormControl, InputLabel, Select, TextField } from "@mui/material";
import Button from "@mui/material/Button";
import EditIcon from "@mui/icons-material/Edit";
import EditNoteIcon from "@mui/icons-material/EditNote";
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

export default function EditProductModal({ product, categories, setProducts }) {
  const [productId, setProductId] = React.useState(product.id);
  const [nameInput, setNameInput] = React.useState(product.name);
  const [uniqueNameInput, setUniqueNameInput] = React.useState(
    product.uniqueName,
  );
  const [quantityInput, setQuantityInput] = React.useState(product.quantity);
  const [priceInput, setPriceInput] = React.useState(product.price);
  const [categoryInput, setCategoryInput] = React.useState(product.category);

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);

  const handleClose = () => setOpen(false);

  const handleSumbit = () => {
    const product = {
      name: nameInput,
      uniqueName: uniqueNameInput,
      price: priceInput,
      quantity: quantityInput,
      category: categoryInput,
    };

    axios
      .put(`${BASE_URL}/v1/update/product/${productId}`, product)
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
          <TextField
            required
            fullWidth
            value={quantityInput}
            onChange={handleQuantityInputChange}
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
            onClick={handleSumbit}
            sx={{ mt: 2 }}
            color="secondary"
            variant="contained"
            endIcon={<EditNoteIcon />}
          >
            Termék módosítása
          </Button>
        </Paper>
      </Modal>
    </div>
  );
}
