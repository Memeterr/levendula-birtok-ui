import Typography from "@mui/material/Typography";
import * as React from "react";
import { useEffect, useState } from "react";
import {
  Card,
  CardActions,
  CardContent,
  CardMedia,
  FormControl,
  FormControlLabel,
  Grid,
  Select,
  Switch,
  ToggleButton,
} from "@mui/material";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import {
  addToCart,
  canBuyMore,
  getCartProductDetails,
} from "../utils/ShoppingCartUtils";
import Flippy, { BackSide, FrontSide } from "react-flippy";
import NoSSR from "./NoSSR";
import ProductDetailTabs from "./ProductDetailTabs";
import SpinnerWithText from "./SpinnerWithText";
import Paper from "@mui/material/Paper";
import MenuItem from "@mui/material/MenuItem";
import Pagination from "@mui/material/Pagination";

const productCategories = [
  {
    id: 0,
    name: "SCENT_BAG",
    isSelected: false,
    displayName: "Illatzsák",
  },
  {
    id: 1,
    name: "EYE_PILLOW",
    isSelected: false,
    displayName: "Szempárna",
  },
  {
    id: 2,
    name: "SYRUP",
    isSelected: false,
    displayName: "Szörp",
  },
  // {
  //   id: 3,
  //   name: "HEALTH",
  //   isSelected: false,
  //   displayName: "Egészség",
  // },
  {
    id: 4,
    name: "OIL",
    isSelected: false,
    displayName: "Olaj",
  },
  {
    id: 5,
    name: "MAGNET",
    isSelected: false,
    displayName: "Mágnes",
  },
  {
    id: 6,
    name: "SALT_BAG",
    isSelected: false,
    displayName: "Sópárna",
  },
  {
    id: 7,
    name: "TEA",
    isSelected: false,
    displayName: "Tea",
  },
];

export default function ProductDisplay({ products }) {
  const [productsPerPage, setProductsPerPage] = useState(6);
  const [paginationCount, setPaginationCount] = useState(
    Math.ceil(products.length / productsPerPage),
  );
  const [page, setPage] = React.useState(1);
  const handlePaginationChange = (event, value) => {
    setPage(value);
    setControlledProducts(
      products.slice((value - 1) * productsPerPage, value * productsPerPage),
    );
    //TODO apply current filters
    //TODO inStock filtering not working
    // also handle paginationCount, only show the right amount

    //FIXME pagination not showing up
  };

  const [controlledProducts, setControlledProducts] = useState(
    products
      .sort(function (a, b) {
        //TODO refactor into separate function --- points.sort(function(a, b){return a - b});
        if (a.popularityScore < b.popularityScore) {
          return 1;
        }
        if (a.popularityScore > b.popularityScore) {
          return -1;
        }
        return 0;
      })
      .slice((page - 1) * productsPerPage, page * productsPerPage),
  );

  const [categories, setCategories] = useState(productCategories);
  const [categoriesSelected, setCategoriesSelected] = useState(
    productCategories.map((p, index) => ({ name: p.name, isSelected: false })),
  );
  const [userCategoriesSelected, setUserCategoriesSelected] = useState(
    productCategories.map((p, index) => ({ name: p.name, isSelected: true })),
  );
  const [previousCategoriesSelected, setPreviousCategoriesSelected] = useState(
    productCategories.map((p, index) => ({ name: p.name, isSelected: true })),
  );
  const [isSelected, setIsSelected] = useState(false);

  const [toggleAll, setToggleAll] = useState(true);
  const [sorting, setSorting] = useState("popularity");

  const [cartItems, setCartItems] = useState(
    typeof window !== "undefined" ? getCartProductDetails() : null,
  );
  const [isFlippedArr, setIsFlippedArr] = useState(
    controlledProducts.map((p, index) => ({ id: p.id, isFlipped: false })),
  );
  const [isFlipped, setIsFlipped] = useState(false);

  const [switchInStock, setSwitchInStock] = React.useState(false);
  const handleSwitchChange = (event) => {
    setSwitchInStock(event.target.checked);
  };

  useEffect(() => {
    setCategories(categories);
    if (
      !categoriesSelected.map((i) => i.isSelected).includes(true) &&
      !toggleAll
    ) {
      setToggleAll(true);
      setPaginationCount(Math.ceil(products.length / productsPerPage)); //TODO keep already applied filtering?
    }
  }, [productCategories, categoriesSelected, isSelected]);

  useEffect(() => {
    let names = userCategoriesSelected
      .filter((i) => i.isSelected === true)
      .map((i) => i.name);
    let sortedProducts = [];
    if (toggleAll) {
      // FIXME the toggle all button uses the user selected categories, instead it should use all categories
      // FIXME find code segment where toggle button activates/deactivates
      sortedProducts = products.slice(
        (page - 1) * productsPerPage,
        page * productsPerPage,
      );
      setControlledProducts(sortedProducts);
      setPaginationCount(Math.ceil(products.length / productsPerPage));
    } else {
      sortedProducts = products
        .filter((p) => names.includes(p.category))
        .slice((page - 1) * productsPerPage, page * productsPerPage);
      setControlledProducts(sortedProducts);
      setPaginationCount(Math.ceil(sortedProducts.length / productsPerPage));
    }
  }, [productCategories, categoriesSelected, isSelected, toggleAll, page]);

  useEffect(() => {
    setControlledProducts(
      products.slice((page - 1) * productsPerPage, page * productsPerPage),
    );
    setIsFlippedArr(
      products.map((p, index) => ({ id: p.id, isFlipped: false })),
    );
  }, [products, page]);

  useEffect(() => {
    const names = userCategoriesSelected //TODO refactor into separate function
      .filter((i) => i.isSelected === true)
      .map((i) => i.name);
    if (switchInStock) {
      let tmp = products
        .filter((p) => p.quantity > 0)
        .filter((p) => names.includes(p.category))
        .slice((page - 1) * productsPerPage, page * productsPerPage);
      setControlledProducts(tmp);
      setPaginationCount(Math.ceil(tmp.length / productsPerPage));
    } else {
      let tmp = products.filter((p) => names.includes(p.category));
      let paginatedTmp = tmp.slice(
        (page - 1) * productsPerPage,
        page * productsPerPage,
      );
      setControlledProducts(
        // tmp,
        tmp.slice((page - 1) * productsPerPage, page * productsPerPage),
      );
      // .slice((page - 1) * productsPerPage, page * productsPerPage);
      if (Math.ceil(tmp.length / productsPerPage) !== 0) {
        setPaginationCount(Math.ceil(tmp.length / productsPerPage));
      }
    }
  }, [switchInStock, page, products.length]);

  useEffect(() => {
    setCartItems(getCartProductDetails());

    const listenStorageChange = () => {
      setCartItems(getCartProductDetails());
    };
    window.addEventListener("storage", listenStorageChange);
    return () => window.removeEventListener("storage", listenStorageChange);
  }, []);

  const handleSortingChange = (event) => {
    setSorting(event.target.value);
  };

  useEffect(() => {
    const names = userCategoriesSelected
      .filter((i) => i.isSelected === true)
      .map((i) => i.name);
    let sortedProducts = [];
    if (sorting === "popularity") {
      sortedProducts = products
        .filter((p) => names.includes(p.category))
        .sort(function (a, b) {
          if (a.popularityScore < b.popularityScore) {
            return 1;
          }
          if (a.popularityScore > b.popularityScore) {
            return -1;
          }
          return 0;
        });
    } else if (sorting === "ascending") {
      sortedProducts = products
        .filter((p) => names.includes(p.category))
        .sort(function (a, b) {
          //TODO refactor into separate function --- points.sort(function(a, b){return a - b});
          if (a.price < b.price) {
            return -1;
          }
          if (a.price > b.price) {
            return 1;
          }
          return 0;
        });
    } else if (sorting === "descending") {
      const tmp = products
        .filter((p) => names.includes(p.category))
        .sort(function (a, b) {
          if (a.price < b.price) {
            return -1;
          }
          if (a.price > b.price) {
            return 1;
          }
          return 0;
        });
      tmp.reverse(); //TODO instead of reverse() just flip -1 and 1
      sortedProducts = tmp;
    }
    if (switchInStock) {
      setControlledProducts(
        sortedProducts
          .filter((p) => p.quantity > 0)
          .slice((page - 1) * productsPerPage, page * productsPerPage),
      );
    } else {
      setControlledProducts(
        sortedProducts.slice(
          (page - 1) * productsPerPage,
          page * productsPerPage,
        ),
      );
    }
  }, [sorting, page, switchInStock]);

  return (
    <div>
      <Grid
        container
        item
        direction={"column"}
        sx={{
          mt: { xs: 5, sm: 5, md: 10, lg: 10, xl: 10 },
        }}
      >
        <Grid
          container
          item
          sx={{
            pl: { xs: 1, sm: 5, md: 10, lg: 5, xl: 20 },
            pr: { xs: 1, sm: 5, md: 10, lg: 5, xl: 20 },
          }}
        >
          <Paper
            // elevation={3}
            sx={{
              // ml: { xs: 0.5, sm: 5, md: 10, lg: 10, xl: 23 },
              // mr: { xs: 0.5, sm: 5, md: 10, lg: 10, xl: 23 },
              width: "100%",
              overflow: "auto",
              height: { sx: "80px", sm: "70px" },
              backgroundColor: "#f1f3f5",
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              justifyContent: "space-between",
              // boxShadow:
              //   "0px 3px 1px -2px rgb(168,138,191),0px 2px 2px 0px rgb(168,138,191),0px 1px 1px 0px rgb(168,138,191)",
              // boxShadow:
              //   "0px 3px 1px -2px rgb(168,138,191),0px 2px 2px 0px rgb(168,138,191,0.9),0px 1px 5px 0px rgb(168,138,191,0.3)",
              boxShadow:
                "0px 3px 3px -2px rgba(168,138,191, 0.3), 0px 3px 3px -2px rgba(168,138,191, 0.8)",
            }}
          >
            <FormControlLabel
              sx={{ ml: { xs: 0.5, sm: 2 } }}
              value="top"
              control={
                <Switch
                  color="primary"
                  checked={switchInStock}
                  onChange={handleSwitchChange}
                  inputProps={{ "aria-label": "controlled" }}
                />
              }
              label="Csak készleten lévő elemek mutatása"
              labelPlacement="end"
            />
            <Box
              sx={{
                display: "flex",
              }}
            >
              <Typography
                sx={{
                  display: "flex",
                  alignItems: "center",
                  ml: { xs: 2, sm: 0 },
                }}
              >
                Rendezés:
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <FormControl variant="standard" sx={{ m: 1, minWidth: 120 }}>
                  <Select
                    disableUnderline={true}
                    labelId="demo-simple-select-standard-label"
                    id="demo-simple-select-standard"
                    value={sorting}
                    onChange={handleSortingChange}
                    label="Rendezés"
                  >
                    <MenuItem value={"popularity"}>Legnépszerűbb</MenuItem>
                    <MenuItem value={"ascending"}>Ár szerint növekvő</MenuItem>
                    <MenuItem value={"descending"}>
                      Ár szerint csökkenő
                    </MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </Box>
          </Paper>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              mt: 1,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", ml: 1, mr: 1 }}>
              <Typography color={"text.secondary"}>
                <strong>Szűrők:</strong>
              </Typography>
            </Box>
            <Box>
              {categories.map((category) => (
                <ToggleButton
                  sx={{ ml: 0.5 }}
                  key={category.id}
                  value={category.name}
                  color={"primary"}
                  selected={
                    categoriesSelected.find((i) => i.name === category.name)
                      .isSelected
                  }
                  onChange={() => {
                    let currentCategory = categoriesSelected.find(
                      (element) => element.name === category.name,
                    );
                    const categoryIndex =
                      categoriesSelected.indexOf(currentCategory);
                    categoriesSelected[categoryIndex].isSelected =
                      !categoriesSelected[categoryIndex].isSelected;

                    setCategoriesSelected(categoriesSelected);

                    userCategoriesSelected.forEach(
                      (i, index) =>
                        (i.isSelected = categoriesSelected[index].isSelected),
                    );
                    if (
                      !userCategoriesSelected
                        .map((i) => i.isSelected)
                        .includes(true)
                    ) {
                      userCategoriesSelected.forEach(
                        (i) => (i.isSelected = true),
                      );
                    }
                    setUserCategoriesSelected(userCategoriesSelected);

                    setIsSelected(!isSelected);
                    setToggleAll(false);
                  }}
                >
                  <Typography variant={"body"}>
                    {category.displayName}
                  </Typography>
                  {/*<CheckIcon />*/}
                </ToggleButton>
              ))}
              <ToggleButton
                sx={{ ml: 0.5 }}
                key={"toggleAll"}
                value="toggleall"
                color={"primary"}
                selected={toggleAll}
                onChange={() => {
                  setToggleAll(!toggleAll);
                  if (toggleAll) {
                    console.log(userCategoriesSelected);
                    console.log(previousCategoriesSelected);
                    categoriesSelected.forEach(
                      (i, index) =>
                        (i.isSelected =
                          previousCategoriesSelected[index].isSelected),
                    );
                    console.log("on -> off");
                  } else {
                    console.log(userCategoriesSelected);
                    console.log(previousCategoriesSelected);
                    categoriesSelected.forEach((i) => (i.isSelected = false));
                    previousCategoriesSelected.forEach(
                      (i, index) =>
                        (i.isSelected =
                          userCategoriesSelected[index].isSelected),
                    );
                    setPreviousCategoriesSelected(userCategoriesSelected);
                    // userCategoriesSelected.forEach(
                    //   (i) => (i.isSelected = true),
                    // );
                    console.log("off -> on");
                  }
                }}
              >
                <Box
                  component="img"
                  maxWidth={"30px"}
                  maxHeight={"30px"}
                  src="./toggle-all.png"
                  alt={"ToggleAll"}
                  sx={{
                    mt: 0.3,
                    mb: 0.3,
                    width: "20px",
                    height: "20px",
                  }}
                  style={{
                    filter: toggleAll
                      ? "invert(74%) sepia(93%) saturate(986%) hue-rotate(200deg) brightness(80%) contrast(83%)"
                      : "invert(42%) sepia(5%) saturate(16%) hue-rotate(6deg) brightness(91%) contrast(86%)",
                  }}
                />
              </ToggleButton>
            </Box>
          </Box>
        </Grid>

        <Grid
          container
          direction={"row"}
          justifyContent={"center"}
          alignItems={"center"}
          rowSpacing={5}
          sx={{
            mt: { xs: 0, sm: 3, md: 3, lg: 3, xl: 3 },
            mb: { xs: 5, sm: 5, md: 5, lg: 5, xl: 5 },
            pl: { xs: 1, sm: 5, md: 10, lg: 5, xl: 20 },
            pr: { xs: 1, sm: 5, md: 10, lg: 5, xl: 20 },
          }}
        >
          {typeof controlledProducts !== "undefined" &&
          controlledProducts.length > 0 ? (
            controlledProducts.map((product) => (
              <Grid
                key={product.id}
                container
                item
                lg={4}
                md={6}
                xs={12}
                justifyContent={"center"}
                alignItems={"center"}
              >
                <NoSSR>
                  <Flippy
                    flipOnHover={false} // default false
                    flipOnClick={false} // default false
                    isFlipped={
                      isFlippedArr.find((element) => element.id === product.id)
                        .isFlipped
                    }
                    flipDirection="vertical"
                  >
                    <FrontSide style={{ padding: 0 }}>
                      <Card
                        sx={{
                          maxWidth: 345,
                          ":hover": { boxShadow: 8 },
                        }}
                      >
                        <CardMedia
                          component="img"
                          loading="lazy"
                          alt={product.name}
                          height="140"
                          image={product.img}
                        />
                        <CardContent>
                          <Box
                            display={"flex"}
                            justifyContent={"space-between"}
                            alignItems={"center"}
                            sx={{ mb: 0, minHeight: 65 }}
                          >
                            <Typography
                              gutterBottom
                              variant="h5"
                              component="div"
                              sx={{ mb: 0 }}
                            >
                              {product.name}
                            </Typography>
                            <Box
                              display={"flex"}
                              textAlign={"center"}
                              justifyContent={"center"}
                            >
                              <Typography
                                variant="body2"
                                color="text.secondary"
                                style={{ whiteSpace: "pre-line" }}
                                sx={{ pr: 0.7 }}
                              >
                                {product.quantity > 0
                                  ? `Készleten\n (${product.quantity} db)`
                                  : "Elfogyott"}
                              </Typography>

                              {product.quantity > 0 ? (
                                <Box
                                  component="img"
                                  maxWidth={"20px"}
                                  maxHeight={"20px"}
                                  src="./ready-stock.png"
                                  alt={"Készleten"}
                                  style={{
                                    filter:
                                      "invert(23%) sepia(13%) saturate(5371%) hue-rotate(88deg) brightness(98%) contrast(80%)",
                                  }}
                                />
                              ) : (
                                <Box
                                  component="img"
                                  maxWidth={"20px"}
                                  maxHeight={"20px"}
                                  src="./out-of-stock.png"
                                  alt={"Kifogyott"}
                                  style={{
                                    filter:
                                      "invert(18%) sepia(57%) saturate(4554%) hue-rotate(349deg) brightness(90%) contrast(87%)",
                                  }}
                                />
                              )}
                            </Box>
                          </Box>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ mb: 2 }}
                          >
                            {product.price} Ft
                          </Typography>
                          <Typography
                            sx={{ minHeight: 61 }}
                            variant="body2"
                            color="text.secondary"
                          >
                            {product.shortDescription}
                          </Typography>
                        </CardContent>
                        <CardActions>
                          <Button
                            onClick={() => {
                              if (product.quantity > 0) {
                                addToCart(product);
                                window.dispatchEvent(new Event("storage"));
                              }
                            }}
                            disabled={
                              !product.quantity > 0 || !canBuyMore(product)
                            }
                            variant="outlined"
                            color="info"
                            size="small"
                          >
                            Kosárba rakom
                          </Button>
                          <Button
                            onClick={() => {
                              let currentProduct = isFlippedArr.find(
                                (element) => element.id === product.id,
                              );
                              const productIndex =
                                isFlippedArr.indexOf(currentProduct);
                              isFlippedArr[productIndex].isFlipped =
                                !isFlippedArr[productIndex].isFlipped;
                              setIsFlippedArr(isFlippedArr);
                              setIsFlipped(!isFlipped);
                            }}
                            variant="outlined"
                            color="info"
                            size="small"
                          >
                            Bővebb leírás
                          </Button>
                        </CardActions>
                      </Card>
                    </FrontSide>
                    <BackSide
                      style={{
                        padding: 0,
                        backgroundColor: "#fff",
                        borderRadius: "5px",
                      }}
                    >
                      <Card
                        sx={{
                          height: "100%",
                          maxWidth: 345,
                          position: "relative",
                          ":hover": { boxShadow: 8 },
                        }}
                      >
                        <ProductDetailTabs product={product} />
                        <CardActions sx={{ bottom: 0, position: "absolute" }}>
                          <Button
                            onClick={() => {
                              let currentProduct = isFlippedArr.find(
                                (element) => element.id === product.id,
                              );
                              const productIndex =
                                isFlippedArr.indexOf(currentProduct);
                              isFlippedArr[productIndex].isFlipped =
                                !isFlippedArr[productIndex].isFlipped;
                              setIsFlipped(!isFlipped);
                            }}
                            variant="outlined"
                            color="info"
                            size="small"
                          >
                            Vissza
                          </Button>
                        </CardActions>
                      </Card>
                    </BackSide>
                  </Flippy>
                </NoSSR>
              </Grid>
            ))
          ) : products === "undefiend" || products.length === 0 ? (
            <SpinnerWithText />
          ) : (
            <Typography>
              Nincs a beállított szűröknek megfelelő termék.
            </Typography>
          )}
        </Grid>
        <Grid
          container
          item
          sx={{
            pl: { xs: 1, sm: 5, md: 10, lg: 5, xl: 20 },
            pr: { xs: 1, sm: 5, md: 10, lg: 5, xl: 20 },
            justifyContent: "end",
          }}
        >
          <Pagination
            count={paginationCount}
            page={page}
            onChange={handlePaginationChange}
            variant="outlined"
            color="secondary"
          />
        </Grid>
      </Grid>
      <a name={"rendeles"}>
        <Box id={"rendeles"}></Box>
      </a>
    </div>
  );
}
