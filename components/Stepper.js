import * as React from "react";
import { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import {
  Alert,
  Autocomplete,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Grid,
  InputLabel,
  Select,
  Snackbar,
  TextField,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import WarningIcon from "@mui/icons-material/Warning";
import { clearCart, getCartProductDetails } from "../utils/ShoppingCartUtils";
import ReCAPTCHA from "react-google-recaptcha";
import CircularProgress from "@mui/material/CircularProgress";
import MenuItem from "@mui/material/MenuItem";
import axios from "axios";
import { BASE_URL } from "../utils/const";
import {
  loadFoxpostPickupPoints,
  loadMplPickupPoints,
  loadPacketaPickupPoints,
} from "../lib/load-cms";
import { mapPacketaPickupPoints } from "../lib/utils";
import AszfAndPrivacyModal from "./AszfAndPrivacyModal";

const steps = ["Személyes adatok", "Szállítás", "Rendelés leadása"];

function determineOdd(key) {
  return key % 2 === 1;
}

export default function HorizontalLinearStepper({
  setShippingPrice,
  setIsShippingChanged,
  isAllowedToOrder,
  carriers,
}) {
  const captchaRef = useRef(null);

  const [autocompleteOpen, setAutocompleteOpen] = React.useState(false);
  const [autocompleteOptions, setAutocompleteOptions] = React.useState([]);

  const [autocompleteLoading, setAutocompleteLoading] = React.useState(true);
  const [foxpostLoading, setFoxpostLoading] = React.useState(true);
  const [mplLoading, setMplLoading] = React.useState(true);
  const [packetaLoading, setPacketaLoading] = React.useState(true);

  const [mplData, setMplData] = React.useState([]);
  const [foxpostData, setFoxpostData] = React.useState([]);
  const [packetaData, setPacketaData] = React.useState([]);

  const [orderLoading, setOrderLoading] = React.useState(false);
  const [orderError, setOrderError] = React.useState(false);
  const [activeStep, setActiveStep] = React.useState(0);
  const [open, setOpen] = React.useState(false);
  const [response, setResponse] = React.useState([]);

  const [isBillingSame, setIsBillingSame] = useState(true);
  const [isAszfAccepted, setIsAszfAccepted] = useState(false);

  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState({});

  const [nameInput, setNameInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  const [taxNumberInput, setTaxNumberInput] = useState("");
  const [shippingZipInput, setShippingZipInput] = useState("");
  const [shippingCityInput, setShippingCityInput] = useState("");
  const [shippingStreetInput, setShippingStreetInput] = useState("");
  const [billingZipInput, setBillingZipInput] = useState("");
  const [billingCityInput, setBillingCityInput] = useState("");
  const [billingStreetInput, setBillingStreetInput] = useState("");
  const [carrierInput, setCarrierInput] = useState("mpl");
  const [pickUpPoint, setPickUpPoint] = useState("");
  const [commentInput, setCommentInput] = useState("");
  const [autoCompleteKey, setAutoCompleteKey] = useState(false);

  React.useEffect(() => {
    if (activeStep === 1 && autocompleteOptions.length === 0) {
      if (mplData.length === 0) {
        (async () => {
          const data = await loadMplPickupPoints();
          setMplData(data);
        })();
      }
      if (foxpostData.length === 0) {
        (async () => {
          const data = await loadFoxpostPickupPoints();
          setFoxpostData(data);
        })();
      }
      if (packetaData.length === 0) {
        (async () => {
          loadPacketaPickupPoints().then((res) => {
            const data = mapPacketaPickupPoints(res);
            setPacketaData(data);
          });
        })();
      }
    }
  }, [activeStep]);

  useEffect(() => {
    if (autocompleteOpen) {
      if (carrierInput === "packeta" && packetaData.length === 0) {
        setAutocompleteLoading(true);
      } else if (carrierInput === "packeta" && packetaData.length > 0) {
        setPacketaLoading(false);
        setAutocompleteLoading(false);
      }
      if (carrierInput === "foxpost" && foxpostData.length === 0) {
        setAutocompleteLoading(true);
      } else if (carrierInput === "foxpost" && foxpostData.length > 0) {
        setAutocompleteLoading(false);
        setFoxpostLoading(false);
      }
      if (carrierInput === "mpl" && mplData.length === 0) {
        setAutocompleteLoading(true);
      } else if (carrierInput === "mpl" && mplData.length > 0) {
        setAutocompleteLoading(false);
        setMplLoading(false);
      }
    } else {
      setAutocompleteLoading(false);
    }
  }, [autocompleteOpen, carrierInput, packetaData, foxpostData, mplData]);

  useEffect(() => {
    setCarrierInput(carrierInput);
    if (carrierInput === "foxpost" && foxpostLoading === false) {
      setAutocompleteOptions(foxpostData);
    }
    if (carrierInput === "mpl" && mplLoading === false) {
      setAutocompleteOptions(mplData);
    }
    if (carrierInput === "packeta" && packetaLoading === false) {
      setAutocompleteOptions(packetaData);
    }
  }, [carrierInput, foxpostLoading, mplLoading, packetaLoading]);

  const handleNameInputChange = (event) => {
    setNameInput(event.target.value);
  };
  const handleEmailInputChange = (event) => {
    setEmailInput(event.target.value);
  };
  const handlePhoneInputChange = (event) => {
    setPhoneInput(event.target.value);
  };
  const handleTaxNumberInputChange = (event) => {
    setTaxNumberInput(event.target.value);
  };
  const handleShippingZipCodeInputChange = (event) => {
    setShippingZipInput(event.target.value);
  };
  const handleShippingCityInputChange = (event) => {
    setShippingCityInput(event.target.value);
  };
  const handleShippingAddressInputChange = (event) => {
    setShippingStreetInput(event.target.value);
  };
  const handleBillingZipCodeInputChange = (event) => {
    setBillingZipInput(event.target.value);
  };
  const handleBillingCityInputChange = (event) => {
    setBillingCityInput(event.target.value);
  };
  const handleBillingAddressInputChange = (event) => {
    setBillingStreetInput(event.target.value);
  };

  const handleBillingChange = (event) => {
    setIsBillingSame((current) => !current);
  };

  const handleAszfChange = (event) => {
    setIsAszfAccepted((current) => !current);
  };

  const handleCommentInputChange = (event) => {
    setCommentInput(event.target.value);
  };

  const handleCarrierGroupChange = (event) => {
    setCarrierInput(event.target.value);
    setShippingPrice(
      carriers.find((item) => item.value === event.target.value).price,
    );
    setIsShippingChanged(true);
    if (event.target.value === "foxpost") {
      setAutocompleteOptions(
        Array.isArray(foxpostData) && foxpostData.length > 0 ? foxpostData : [],
      );
    } else if (event.target.value === "packeta") {
      setAutocompleteOptions(
        Array.isArray(packetaData) && packetaData.length > 0 ? packetaData : [],
      );
    } else if (event.target.value === "mpl") {
      setAutocompleteOptions(
        Array.isArray(mplData) && mplData.length > 0 ? mplData : [],
      );
    } else {
      setAutocompleteOptions([]);
    }
    setPickUpPoint("");
    setAutoCompleteKey(!autoCompleteKey);
  };

  const handlePickUpChange = (value) => {
    setPickUpPoint(value);
  };

  const handleSubmit = (e) => {
    //e.preventDefault();

    const token = captchaRef.current.getValue();
    let order = {
      customerName: nameInput,
      email: emailInput,
      phone: phoneInput,
      taxNumber: taxNumberInput,
      shippingName: nameInput,
      shippingZip: shippingZipInput,
      shippingCity: shippingCityInput,
      shippingStreet: shippingStreetInput,
      billingZip:
        !isBillingSame ||
        pickUpPoint !== "" ||
        (pickUpPoint === "" && shippingZipInput === "")
          ? billingZipInput
          : shippingZipInput,
      billingCity:
        !isBillingSame ||
        pickUpPoint !== "" ||
        (pickUpPoint === "" && shippingZipInput === "")
          ? billingCityInput
          : shippingCityInput,
      billingStreet:
        !isBillingSame ||
        pickUpPoint !== "" ||
        (pickUpPoint === "" && shippingZipInput === "")
          ? billingStreetInput
          : shippingStreetInput,
      carrier: carrierInput,
      pickUpPoint: pickUpPoint.address === undefined ? "" : pickUpPoint.address,
      comment: commentInput,
      isAszfAccepted: isAszfAccepted,
      captchaToken: token,
      products: getCartProductDetails().map((item) => ({
        id: item.id,
        quantityInCart: item.quantityInCart,
        imgUrl: item.imgUrl,
      })),
    };

    axios
      .post(`${BASE_URL}/v1/order`, order)
      .then((response) => {
        setOrderError(false);
        clearCart();
        window.dispatchEvent(new Event("storage"));
        handleNext();
        setOrderLoading(false);
        setOpen(true);
      })
      .catch((error) => {
        setOrderError(true);
        setResponse(error.response.data);
        handleNext();
        setOrderLoading(false);
        setOpen(true);
      });
    captchaRef.current.reset();
  };

  const handleSnackbarClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setOpen(false);
  };

  const handleNext = () => {
    let isError = false;
    if (activeStep === 0 && nameInput.length === 0) {
      isError = true;
      setIsError(true);
      setErrorMessage((prev) => ({
        ...prev,
        nameInput: "Ez a mező nem lehet üres!",
      }));
    } else {
      setErrorMessage((prev) => ({
        ...prev,
        nameInput: "",
      }));
    }
    if (
      activeStep === 0 &&
      (!emailInput.includes("@") || !emailInput.includes("."))
    ) {
      isError = true;
      setIsError(true);
      setErrorMessage((prev) => ({
        ...prev,
        emailInput: "Helyes email címet adj meg!",
      }));
    } else {
      setErrorMessage((prev) => ({
        ...prev,
        emailInput: "",
      }));
    }
    if (activeStep === 0 && phoneInput.length === 0) {
      isError = true;
      setIsError(true);
      setErrorMessage((prev) => ({
        ...prev,
        phoneInput: "Ez a mező nem lehet üres!",
      }));
    } else {
      setErrorMessage((prev) => ({
        ...prev,
        phoneInput: "",
      }));
    }
    if (
      activeStep === 1 &&
      shippingZipInput.length === 0 &&
      carrierInput === "home"
    ) {
      isError = true;
      setIsError(true);
      setErrorMessage((prev) => ({
        ...prev,
        shippingZipCodeInput: "Ez a mező nem lehet üres!",
      }));
    } else {
      setErrorMessage((prev) => ({
        ...prev,
        shippingZipCodeInput: "",
      }));
    }
    if (
      activeStep === 1 &&
      shippingCityInput.length === 0 &&
      carrierInput === "home"
    ) {
      isError = true;
      setIsError(true);
      setErrorMessage((prev) => ({
        ...prev,
        shippingCityInput: "Ez a mező nem lehet üres!",
      }));
    } else {
      setErrorMessage((prev) => ({
        ...prev,
        shippingCityInput: "",
      }));
    }
    if (
      activeStep === 1 &&
      shippingStreetInput.length === 0 &&
      carrierInput === "home"
    ) {
      isError = true;
      setIsError(true);
      setErrorMessage((prev) => ({
        ...prev,
        shippingAddressInput: "Ez a mező nem lehet üres!",
      }));
    } else {
      setErrorMessage((prev) => ({
        ...prev,
        shippingAddressInput: "",
      }));
    }
    if (
      (activeStep === 1 && !isBillingSame && billingZipInput.length === 0) ||
      (activeStep === 1 && carrierInput !== "home" && !isBillingSame) ||
      (activeStep === 1 &&
        carrierInput !== "home" &&
        billingZipInput.length === 0)
    ) {
      isError = true;
      setIsError(true);
      setErrorMessage((prev) => ({
        ...prev,
        billingZipCodeInput: "Ez a mező nem lehet üres!",
      }));
    } else {
      setErrorMessage((prev) => ({
        ...prev,
        billingZipCodeInput: "",
      }));
    }
    if (
      (activeStep === 1 && !isBillingSame && billingCityInput.length === 0) ||
      (activeStep === 1 && carrierInput !== "home" && !isBillingSame) ||
      (activeStep === 1 &&
        carrierInput !== "home" &&
        billingCityInput.length === 0)
    ) {
      isError = true;
      setIsError(true);
      setErrorMessage((prev) => ({
        ...prev,
        billingCityInput: "Ez a mező nem lehet üres!",
      }));
    } else {
      setErrorMessage((prev) => ({
        ...prev,
        billingCityInput: "",
      }));
    }
    if (
      (activeStep === 1 && !isBillingSame && billingStreetInput.length === 0) ||
      (activeStep === 1 && carrierInput !== "home" && !isBillingSame) ||
      (activeStep === 1 &&
        carrierInput !== "home" &&
        billingStreetInput.length === 0)
    ) {
      isError = true;
      setIsError(true);
      setErrorMessage((prev) => ({
        ...prev,
        billingAddressInput: "Ez a mező nem lehet üres!",
      }));
    } else {
      setErrorMessage((prev) => ({
        ...prev,
        billingAddressInput: "",
      }));
    }
    if (
      activeStep === 1 &&
      carrierInput !== "home" &&
      carrierInput !== "inPerson" &&
      (pickUpPoint === "" || pickUpPoint === null)
    ) {
      isError = true;
      setIsError(true);
      setErrorMessage((prev) => ({
        ...prev,
        pickUpPoint: "Csomagpont megadása kötelező!",
      }));
    } else {
      setErrorMessage((prev) => ({
        ...prev,
        pickUpPoint: "",
      }));
    }
    if (!isError) {
      setIsError(false);
      setErrorMessage({});
      setActiveStep((prevActiveStep) => prevActiveStep + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleReset = () => {
    if (!orderError) {
      setNameInput("");
      setEmailInput("");
      setPhoneInput("");
      setTaxNumberInput("");
      setShippingZipInput("");
      setShippingCityInput("");
      setShippingStreetInput("");
      setBillingZipInput("");
      setBillingCityInput("");
      setShippingStreetInput("");
      setCarrierInput("");
      setCommentInput("");
    }
    setActiveStep(0);
    setIsAszfAccepted(false);
  };

  return (
    <Box sx={{ width: "100%", mt: 3 }}>
      <Stepper sx={{ mb: 3 }} activeStep={activeStep} alternativeLabel>
        {steps.map((label, index) => {
          const stepProps = {};
          const labelProps = {};

          return (
            <Step key={label} {...stepProps}>
              <StepLabel {...labelProps}>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
      {/*<form id="my-form-id" name="myForm" method="post" onSubmit={handleSubmit}>*/}
      {activeStep === steps.length ? (
        <React.Fragment>
          {!orderError ? (
            <Box>
              <Typography
                variant={"h5"}
                sx={{ mt: 5, mb: 1, textAlign: "center" }}
              >
                Sikeres rendelés!
              </Typography>
              {pickUpPoint === "" && shippingZipInput === "" ? (
                <Typography
                  variant={"h5"}
                  sx={{ mt: 2, mb: 1, textAlign: "center" }}
                >
                  Hamarosan felvesszük veled a kapcsolatot, hogy egyeztessünk
                  egy megfelelő időpontot a megrendelt termék(ek) átvételéhez.
                </Typography>
              ) : (
                <>
                  <Typography
                    variant={"h5"}
                    sx={{ mt: 2, mb: 1, textAlign: "center" }}
                  >
                    Az utaláshoz szükséges adatokat megtalálod az email-ben
                    csatolmányként küldött díjbekérőben.
                  </Typography>
                  <Typography
                    variant={"h5"}
                    sx={{ mt: 1, mb: 1, textAlign: "center" }}
                  >
                    Utaláskor kérlek közleménybe add meg a rendelésed
                    azonosítóját.
                  </Typography>
                </>
              )}

              <Typography
                variant={"h5"}
                sx={{ mt: 2, mb: 1, textAlign: "center" }}
              >
                Amennyiben nem kaptál megerősítő emailt a rendelésedről, kérlek
                vedd fel velünk a kapcsolatot!
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
                <Box sx={{ flex: "1 1 auto" }} />
                <Button onClick={handleReset}>Rendelnék megint!</Button>
                <Snackbar
                  open={open}
                  autoHideDuration={6000}
                  onClose={handleSnackbarClose}
                  sx={{
                    zIndex: 10001,
                  }}
                >
                  <Alert
                    onClose={handleSnackbarClose}
                    severity="success"
                    sx={{ width: "100%" }}
                  >
                    Sikeres rendelés! Köszönjük!
                  </Alert>
                </Snackbar>
              </Box>
            </Box>
          ) : (
            <Box sx={{ pt: 3 }}>
              <Grid
                container
                direction={"row"}
                sx={{
                  border: "2px solid red",
                  borderRadius: "10px",
                  padding: 2,
                }}
              >
                <Grid
                  container
                  item
                  xs={2}
                  alignItems={"center"}
                  justifyContent={"end"}
                >
                  <WarningIcon
                    sx={{ fontSize: { xs: 40, sm: 50 } }}
                    color={"error"}
                  />
                </Grid>
                <Grid
                  container
                  item
                  xs={10}
                  alignItems={"center"}
                  justifyContent={"center"}
                >
                  <Typography variant={"h5"} sx={{ textAlign: "center" }}>
                    Hiba lépett fel a rendelés feldolgozása közben!
                  </Typography>
                </Grid>
              </Grid>

              <Box
                sx={{
                  mt: 2,
                  mb: 1,
                  padding: 2,
                  border: "2px solid red",
                  borderRadius: "10px",
                }}
              >
                {Object.values(response).map((item, index) => (
                  <Typography
                    key={index}
                    sx={{
                      textAlign: "center",
                      mt: 1,
                      mb: 1,
                    }}
                  >
                    {item}
                  </Typography>
                ))}
              </Box>
              <Typography
                variant={"h5"}
                sx={{ pt: 4, mb: 2, textAlign: "center" }}
                style={{
                  whiteSpace: "pre-line",
                  textJustify: "inter-word",
                  textAlign: "justify",
                }}
              >
                Kérlek próbáld meg a rendelést újra leadni helyes adatokkal, ha
                a hiba továbbra is fennáll, akkor vedd fel velünk a kapcsolatot.
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
                <Box sx={{ flex: "1 1 auto" }} />
                <Button onClick={handleReset}>Újra megpróbálom!</Button>
                <Snackbar
                  open={open}
                  autoHideDuration={6000}
                  onClose={handleSnackbarClose}
                  sx={{
                    zIndex: 10001,
                  }}
                >
                  <Alert
                    onClose={handleSnackbarClose}
                    severity="error"
                    sx={{ width: "100%" }}
                  >
                    Hiba lépett fel a rendelés feldolgozásakor!
                  </Alert>
                </Snackbar>
              </Box>
            </Box>
          )}
        </React.Fragment>
      ) : (
        <Box
          sx={{
            minHeight: "500px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {activeStep === 0 ? (
            <Box>
              <TextField
                error={!!errorMessage.nameInput}
                helperText={errorMessage.nameInput && errorMessage.nameInput}
                fullWidth
                required
                margin="normal"
                id="name"
                value={nameInput}
                onChange={handleNameInputChange}
                label="Név / Cégnév"
              />
              <TextField
                error={!!errorMessage.emailInput}
                helperText={errorMessage.emailInput && errorMessage.emailInput}
                required
                fullWidth
                margin="normal"
                id="email"
                value={emailInput}
                onChange={handleEmailInputChange}
                label="Email cím"
              />
              <TextField
                error={!!errorMessage.phoneInput}
                helperText={errorMessage.phoneInput && errorMessage.phoneInput}
                fullWidth
                required
                margin="normal"
                id="phone"
                value={phoneInput}
                onChange={handlePhoneInputChange}
                label="Telefonszám"
              />
              <TextField
                fullWidth
                margin="normal"
                id="taxNumber"
                value={taxNumberInput}
                onChange={handleTaxNumberInputChange}
                label="Vállakozói adószám, ha van"
              />
            </Box>
          ) : null}
          {activeStep === 1 ? (
            <Box>
              <Typography variant={"subtitle2"} sx={{ mt: 2 }}>
                Szállítás módja
              </Typography>
              <FormControl fullWidth sx={{ mt: 2 }}>
                <InputLabel id="carrier-label">Szállítási mód</InputLabel>
                <Select
                  labelId="carrier-label"
                  id="carrier-select"
                  value={carrierInput}
                  label="Szállítási mód"
                  onChange={handleCarrierGroupChange}
                >
                  {carriers.map((item) => (
                    <MenuItem
                      // onChange={handleCarrierChange}
                      key={item.id}
                      value={item.value}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                        }}
                      >
                        <Box
                          sx={{
                            width: "50px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <img
                            loading="lazy"
                            width={item.width}
                            src={item.logo}
                            alt={item.value}
                          />
                        </Box>
                        <Box
                          sx={{
                            width: "100%",
                            display: "flex",
                          }}
                        >
                          <Box sx={{ ml: 1 }}>{item.name}</Box>
                          <Box sx={{ ml: 1 }}>({item.price} Ft)</Box>
                        </Box>
                      </Box>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              {carrierInput !== "home" && carrierInput !== "inPerson" ? (
                <Autocomplete
                  key={autoCompleteKey}
                  sx={{ mt: 2 }}
                  fullWidth
                  disablePortal
                  id="combo-box-demo"
                  onChange={(event, value) => handlePickUpChange(value)}
                  options={autocompleteOptions}
                  loading={autocompleteLoading}
                  noOptionsText={"Nincs egy átvevőhely se"}
                  loadingText={"Átvevőhelyek betöltése"}
                  open={autocompleteOpen}
                  onOpen={() => {
                    setAutocompleteOpen(true);
                  }}
                  onClose={() => {
                    setAutocompleteOpen(false);
                  }}
                  value={pickUpPoint === "" ? null : pickUpPoint}
                  getOptionLabel={(option) => option.address}
                  renderOption={(props, option) => (
                    <div key={option.operator_id}>
                      <Grid container item {...props}>
                        <Box sx={{ mr: 1 }}>
                          <strong>{option.name}</strong>
                        </Box>
                        <Box>{option.address}</Box>
                      </Grid>
                    </div>
                  )}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Csomagpont"
                      error={!!errorMessage.pickUpPoint}
                      helperText={
                        errorMessage.pickUpPoint && errorMessage.pickUpPoint
                      }
                      InputProps={{
                        ...params.InputProps,
                        endAdornment: (
                          <React.Fragment>
                            {autocompleteLoading && autocompleteOpen ? (
                              <CircularProgress color="inherit" size={20} />
                            ) : null}
                            {params.InputProps.endAdornment}
                          </React.Fragment>
                        ),
                      }}
                    />
                  )}
                />
              ) : null}
              {pickUpPoint !== "" && pickUpPoint !== null ? (
                <Box sx={{ mt: 2 }}>
                  <Typography variant={"subtitle2"}>
                    {pickUpPoint.name}
                  </Typography>
                  <Typography sx={{ mt: 1 }}>
                    <b>Cím:</b> {pickUpPoint.address}
                  </Typography>
                  <Typography sx={{ mt: 1 }}>
                    <b>Megközelítés:</b> {pickUpPoint.findme}
                  </Typography>
                </Box>
              ) : null}

              {carrierInput === "home" ? (
                <Box>
                  <Typography variant={"subtitle2"} sx={{ mt: 2 }}>
                    Szállítási cím
                  </Typography>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: { xs: "column", sm: "row" },
                    }}
                  >
                    <TextField
                      error={!!errorMessage.shippingZipCodeInput}
                      helperText={
                        errorMessage.shippingZipCodeInput &&
                        errorMessage.shippingZipCodeInput
                      }
                      fullWidth
                      required={carrierInput === "home"}
                      margin="normal"
                      id="zipCode"
                      value={shippingZipInput}
                      onChange={handleShippingZipCodeInputChange}
                      label="Irányítószám"
                      sx={{ mr: { xs: 0, sm: 1 } }}
                    />
                    <TextField
                      error={!!errorMessage.shippingCityInput}
                      helperText={
                        errorMessage.shippingCityInput &&
                        errorMessage.shippingCityInput
                      }
                      fullWidth
                      required={carrierInput === "home"}
                      margin="normal"
                      id="city"
                      value={shippingCityInput}
                      onChange={handleShippingCityInputChange}
                      label="Város"
                      sx={{ ml: { xs: 0, sm: 1 } }}
                    />
                  </Box>
                  <TextField
                    error={!!errorMessage.shippingAddressInput}
                    helperText={
                      errorMessage.shippingAddressInput &&
                      errorMessage.shippingAddressInput
                    }
                    fullWidth
                    required={carrierInput === "home"}
                    margin="normal"
                    id="address"
                    value={shippingStreetInput}
                    onChange={handleShippingAddressInputChange}
                    label="Cím"
                  />
                </Box>
              ) : null}

              <Typography variant={"subtitle2"} sx={{ mt: 2 }}>
                Számlázási cím
              </Typography>
              {carrierInput === "home" ? (
                <FormControlLabel
                  required
                  defaultChecked
                  control={
                    <Checkbox
                      checked={isBillingSame}
                      onChange={handleBillingChange}
                    />
                  }
                  label="Megegyezik a szállítási címmel."
                  sx={{ mt: 1 }}
                />
              ) : null}

              {!isBillingSame || carrierInput !== "home" ? (
                <Box>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: { xs: "column", sm: "row" },
                    }}
                  >
                    <TextField
                      error={!!errorMessage.billingZipCodeInput}
                      helperText={
                        errorMessage.billingZipCodeInput &&
                        errorMessage.billingZipCodeInput
                      }
                      fullWidth
                      required={!isBillingSame || carrierInput !== "home"}
                      margin="normal"
                      id="zipCode"
                      value={billingZipInput}
                      onChange={handleBillingZipCodeInputChange}
                      label="Irányítószám"
                      sx={{ mr: { xs: 0, sm: 1 } }}
                    />
                    <TextField
                      error={!!errorMessage.billingCityInput}
                      helperText={
                        errorMessage.billingCityInput &&
                        errorMessage.billingCityInput
                      }
                      fullWidth
                      required={!isBillingSame || carrierInput !== "home"}
                      margin="normal"
                      id="city"
                      value={billingCityInput}
                      onChange={handleBillingCityInputChange}
                      label="Város"
                      sx={{ ml: { xs: 0, sm: 1 } }}
                    />
                  </Box>
                  <TextField
                    error={!!errorMessage.billingAddressInput}
                    helperText={
                      errorMessage.billingAddressInput &&
                      errorMessage.billingAddressInput
                    }
                    fullWidth
                    required={!isBillingSame || carrierInput !== "home"}
                    margin="normal"
                    id="address"
                    value={billingStreetInput}
                    onChange={handleBillingAddressInputChange}
                    label="Cím"
                  />
                </Box>
              ) : null}
            </Box>
          ) : null}
          {activeStep === 2 ? (
            <>
              <Box sx={{ mt: 3 }}>
                <TextField
                  label={"Megjegyzés"}
                  helperText={"Ha bármilyen egyéb kérésed van."}
                  fullWidth
                  sx={{ mt: 1, mb: 3 }}
                  multiline
                  rows={2}
                  value={commentInput}
                  onChange={handleCommentInputChange}
                />
                <FormControlLabel
                  required
                  sx={{
                    ml: 0.5,
                    display: "flex",
                    justifyContent: "center",
                    color:
                      errorMessage.isAszfAccepted !== "undefined" &&
                      errorMessage.isAszfAccepted !== null &&
                      !!errorMessage.isAszfAccepted
                        ? "#d63f3f"
                        : "default",
                  }}
                  control={
                    <Checkbox
                      checked={isAszfAccepted}
                      onChange={handleAszfChange}
                    />
                  }
                  label={<AszfAndPrivacyModal />}
                />
                {errorMessage.isAszfAccepted !== "undefined" &&
                errorMessage.isAszfAccepted !== null &&
                !!errorMessage.isAszfAccepted ? (
                  <FormHelperText
                    sx={{ ml: 2 }}
                    error={!!errorMessage.isAszfAccepted}
                  >
                    {errorMessage.isAszfAccepted && errorMessage.isAszfAccepted}
                  </FormHelperText>
                ) : null}
              </Box>
              <Box
                sx={{
                  mt: 3,
                  mb: 2,
                  display: "flex",
                  justifyContent: "start",
                }}
              >
                <ReCAPTCHA
                  sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}
                  ref={captchaRef}
                />
              </Box>
            </>
          ) : null}

          <Box sx={{ display: "flex", flexDirection: "row", pt: 2, mb: 2 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
            >
              Vissza
            </Button>
            <Box sx={{ flex: "1 1 auto" }} />

            {activeStep === steps.length - 1 ? (
              <Box>
                <Button
                  color="secondary"
                  variant="contained"
                  endIcon={
                    !orderLoading ? (
                      <SendIcon />
                    ) : (
                      <CircularProgress size={"20px"} />
                    )
                  }
                  onClick={() => {
                    let isError = false;
                    if (activeStep === 2 && !isAszfAccepted) {
                      isError = true;
                      setIsError(true);
                      setErrorMessage((prev) => ({
                        ...prev,
                        isAszfAccepted:
                          "Az Adatvédelmi irányelveket és az ÁSZF-et tudomásul venni kötelező!",
                      }));
                    } else {
                      setErrorMessage((prev) => ({
                        ...prev,
                        isAszfAccepted: "",
                      }));
                    }
                    if (!isError) {
                      setOrderLoading(true);
                      setTimeout(() => {
                        handleSubmit();
                      }, 500);
                    }
                  }}
                  disabled={isAllowedToOrder}
                  type="submit"
                  form="my-form-id"
                >
                  Rendelés
                </Button>
              </Box>
            ) : (
              <Button
                color={isError ? "error" : "primary"}
                disabled={isAllowedToOrder}
                onClick={handleNext}
              >
                Következő
              </Button>
            )}
          </Box>
        </Box>
      )}
      {/*</form>*/}
    </Box>
  );
}
