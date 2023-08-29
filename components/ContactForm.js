import Typography from "@mui/material/Typography";
import { Checkbox, FormControlLabel, TextField } from "@mui/material";
import Button from "@mui/material/Button";
import SendIcon from "@mui/icons-material/Send";
import * as React from "react";
import Box from "@mui/material/Box";

export default function ContactForm() {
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
        fullWidth
        margin="normal"
        id="name"
        label="Hogyan hívhatlak?"
      />
      <TextField fullWidth margin="normal" id="email" label="Email címed" />
      <TextField
        id="message"
        fullWidth
        margin="normal"
        multiline
        rows={4}
        label="Ide tudsz írni..."
      />
      <FormControlLabel
        required
        control={<Checkbox />}
        label="Elolvastam és elfogadom az Adatvédelmi irányelvekben foglaltakat."
      />
      <Button
        sx={{ mt: "10px" }}
        color="secondary"
        variant="contained"
        endIcon={<SendIcon />}
      >
        Küldés
      </Button>
    </Box>
  );
}
