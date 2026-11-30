import Typography from "@mui/material/Typography";
import {
  Alert,
  Checkbox,
  FormControlLabel,
  FormHelperText,
  Snackbar,
  TextField,
} from "@mui/material";
import Button from "@mui/material/Button";
import SendIcon from "@mui/icons-material/Send";
import * as React from "react";
import { useState } from "react";
import Box from "@mui/material/Box";
import axios from "axios";
import { BASE_URL } from "../utils/const";
import CircularProgress from "@mui/material/CircularProgress";

export default function ContactForm() {
  const [nameInput, setNameInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [commentInput, setCommentInput] = useState("");
  const [isAszfAccepted, setIsAszfAccepted] = useState(false);

  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState({});

  const [contactLoading, setContactLoading] = React.useState(false);
  const [contactError, setContactError] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const [response, setResponse] = React.useState([]);

  const handleNameInputChange = (event) => {
    setNameInput(event.target.value);
  };
  const handleEmailInputChange = (event) => {
    setEmailInput(event.target.value);
  };
  const handleCommentInputChange = (event) => {
    setCommentInput(event.target.value);
  };
  const handleAszfChange = (event) => {
    setIsAszfAccepted((current) => !current);
  };

  const handleSubmit = () => {
    let isError = false;
    if (nameInput.length === 0) {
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
    if (!emailInput.includes("@") || !emailInput.includes(".")) {
      isError = true;
      setIsError(true);
      setErrorMessage((prev) => ({
        ...prev,
        emailInput: "Ez a mező nem lehet üres!",
      }));
    } else {
      setErrorMessage((prev) => ({
        ...prev,
        emailInput: "",
      }));
    }
    if (commentInput.length === 0) {
      isError = true;
      setIsError(true);
      setErrorMessage((prev) => ({
        ...prev,
        commentInput: "Ez a mező nem lehet üres!",
      }));
    } else {
      setErrorMessage((prev) => ({
        ...prev,
        commentInput: "",
      }));
    }
    if (!isAszfAccepted) {
      isError = true;
      setIsError(true);
      setErrorMessage((prev) => ({
        ...prev,
        isAszfAccepted:
          "Az Adatvédelmi irányelvekben foglaltakat kötelező elfogadni!",
      }));
    } else {
      setErrorMessage((prev) => ({
        ...prev,
        isAszfAccepted: "",
      }));
    }

    if (!isError && !contactLoading) {
      setContactLoading(true);
      setIsError(false);
      setErrorMessage({});

      let contact = {
        name: nameInput,
        email: emailInput,
        message: commentInput,
        isAszfAccepted: isAszfAccepted,
      };

      setTimeout(() => {
        axios
          .post(`${BASE_URL}/v1/contact`, contact)
          .then((response) => {
            setContactError(false);
            setContactLoading(false);
            setOpen(true);
            handleReset();
          })
          .catch((error) => {
            setContactError(true);
            setContactLoading(false);
            setResponse(error.response?.data ?? []);
            setOpen(true);
            handleReset();
          });
      }, 1500);
    }
  };

  const handleReset = () => {
    if (!contactError) {
      setNameInput("");
      setEmailInput("");
      setCommentInput("");
    }
    setIsAszfAccepted(false);
  };

  const handleSnackbarClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setOpen(false);
  };

  return (
    <Box>
      <Typography
        justifyContent="center"
        display="flex"
        sx={{
          typography: {
            xs: "subtitle1",
            sm: "h6",
            md: "h6",
            lg: "h6",
            xl: "h6",
          },
        }}
      >
        Kérdésed van? Keress bátran!
      </Typography>
      <TextField
        error={!!errorMessage.nameInput}
        helperText={errorMessage.nameInput && errorMessage.nameInput}
        fullWidth
        margin="normal"
        id="name"
        label="Hogyan hívhatlak?"
        value={nameInput}
        onChange={handleNameInputChange}
      />
      <TextField
        error={!!errorMessage.emailInput}
        helperText={errorMessage.emailInput && errorMessage.emailInput}
        fullWidth
        margin="normal"
        id="email"
        label="Email címed"
        value={emailInput}
        onChange={handleEmailInputChange}
      />
      <TextField
        error={!!errorMessage.commentInput}
        helperText={errorMessage.commentInput && errorMessage.commentInput}
        id="message"
        fullWidth
        margin="normal"
        multiline
        rows={4}
        label="Ide tudsz írni..."
        value={commentInput}
        onChange={handleCommentInputChange}
      />
      <FormControlLabel
        required
        control={
          <Checkbox
            sx={{
              color:
                errorMessage.isAszfAccepted !== "undefined" &&
                errorMessage.isAszfAccepted !== null &&
                !!errorMessage.isAszfAccepted
                  ? "#d63f3f"
                  : "default",
            }}
            checked={isAszfAccepted}
            onChange={handleAszfChange}
          />
        }
        label="Elolvastam és elfogadom az Adatvédelmi irányelvekben foglaltakat."
      />
      {errorMessage.isAszfAccepted !== "undefined" &&
      errorMessage.isAszfAccepted !== null &&
      !!errorMessage.isAszfAccepted ? (
        <FormHelperText error={!!errorMessage.isAszfAccepted}>
          {errorMessage.isAszfAccepted && errorMessage.isAszfAccepted}
        </FormHelperText>
      ) : null}
      <Button
        sx={{ mt: "10px" }}
        color="secondary"
        variant="contained"
        onClick={() => {
          handleSubmit();
        }}
        disabled={contactLoading}
        endIcon={
          !contactLoading ? <SendIcon /> : <CircularProgress size={"20px"} />
        }
      >
        Küldés
      </Button>
      {!contactError ? (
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
            Sikeresen elküldük az üzeneted!
          </Alert>
        </Snackbar>
      ) : (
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
            Valami hiba lépett fel, kérlek próbáld újra!
          </Alert>
        </Snackbar>
      )}
    </Box>
  );
}
