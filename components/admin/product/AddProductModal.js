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
import { BASE_URL } from "../../../utils/const";
import { loadProductCMS, loadProducts } from "../../../lib/load-cms";
import FormLabel from "@mui/material/FormLabel";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import CircularProgress from "@mui/material/CircularProgress";
import { pairProductsWithCMS } from "../../../lib/utils";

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
  const [highlighted, setHighlighted] = React.useState(false);

  const [loading, setLoading] = React.useState(false);

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const handleSubmit = () => {
    setLoading(true);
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
        const cmsData = await loadProductCMS();
        const products = await loadProducts().then((data) => {
          return data;
        });
        let matchingProducts = pairProductsWithCMS(cmsData.products, products);
        const finalProducts =
          matchingProducts.length > 0 ? matchingProducts : [];
        setProducts(finalProducts);
        setOpen(false);
        setLoading(false);

        setNameInput("");
        setUniqueNameInput("");
        setPriceInput("");
        setQuantityInput("");
        setCategoryInput("");
        setHighlighted(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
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
  const handleHighlightedChange = (event) => {
    setHighlighted(event.target.value);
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

          <FormControl sx={{ mt: 2 }}>
            <FormLabel id="demo-row-radio-buttons-group-label">
              Kiemelés kezdőlapon
            </FormLabel>
            <RadioGroup
              value={highlighted}
              onChange={handleHighlightedChange}
              row
              aria-labelledby="demo-row-radio-buttons-group-label"
              name="row-radio-buttons-group"
            >
              <FormControlLabel
                value={true}
                control={<Radio />}
                label="Kiemelve"
              />
              <FormControlLabel
                value={false}
                control={<Radio />}
                label="Ne legyen kiemelve"
              />
            </RadioGroup>
          </FormControl>

          <Button
            onClick={handleSubmit}
            sx={{ mt: 3 }}
            color="secondary"
            variant="contained"
            endIcon={
              !loading ? (
                <PlaylistAddIcon />
              ) : (
                <CircularProgress size={"20px"} />
              )
            }
          >
            Termék felvétele
          </Button>
        </Paper>
      </Modal>
    </Paper>
  );
}
