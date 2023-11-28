import * as React from "react";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import AszfComponent from "./AszfComponent";
import PrivacyComponent from "./PrivacyComponent";
import CloseIcon from "@mui/icons-material/Close";
import IconButton from "@mui/material/IconButton";
import Box from "@mui/material/Box";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 600,
  bgcolor: "background.paper",
  // border: "2px solid #000",
  boxShadow: 24,
  p: 4,
};

export default function AszfAndPrivacyModal() {
  const [aszfOpen, setAszfOpen] = React.useState(false);
  const [privacyOpen, setPrivacyOpen] = React.useState(false);
  const [scroll, setScroll] = React.useState("paper");
  const handleAszfOpen = (e) => {
    e.preventDefault();
    setAszfOpen(true);
  };
  const handlePrivacyOpen = (e) => {
    e.preventDefault();
    setPrivacyOpen(true);
  };
  const handleAszfClose = () => setAszfOpen(false);
  const handlePrivacyClose = () => setPrivacyOpen(false);

  const descriptionElementRef = React.useRef(null);
  React.useEffect(() => {
    if (open) {
      const { current: descriptionElement } = descriptionElementRef;
      if (descriptionElement !== null) {
        descriptionElement.focus();
      }
    }
  }, [open]);

  return (
    <div>
      <Typography sx={{ fontSize: "14px" }}>
        Elolvastam és elfogadom az
        <Link onClick={handlePrivacyOpen}> Adatvédelmi irányelveket</Link> és az
        <Link onClick={handleAszfOpen}> ÁSZF</Link>
        -et.
      </Typography>

      <Dialog
        open={privacyOpen}
        onClose={handlePrivacyClose}
        scroll={scroll}
        aria-labelledby="scroll-dialog-title"
        aria-describedby="scroll-dialog-description"
      >
        <Box>
          <DialogTitle id="scroll-dialog-title" sx={{ display: "flex" }}>
            Adatvédelmi Irányelvek
            <IconButton
              color="primary"
              size="large"
              onClick={handlePrivacyClose}
            >
              <CloseIcon fontSize={"inherit"} />
            </IconButton>
          </DialogTitle>
        </Box>
        <DialogContent dividers={scroll === "paper"}>
          <DialogContentText
            id="scroll-dialog-description"
            ref={descriptionElementRef}
            tabIndex={-1}
          >
            <PrivacyComponent />
          </DialogContentText>
        </DialogContent>
      </Dialog>

      <Dialog
        open={aszfOpen}
        onClose={handleAszfClose}
        scroll={scroll}
        aria-labelledby="scroll-dialog-title"
        aria-describedby="scroll-dialog-description"
      >
        <Box>
          <DialogTitle id="scroll-dialog-title" sx={{ display: "flex" }}>
            Általános Szerződési Feltételek
            <IconButton color="primary" size="large" onClick={handleAszfClose}>
              <CloseIcon fontSize={"inherit"} />
            </IconButton>
          </DialogTitle>
        </Box>
        <DialogContent dividers={scroll === "paper"}>
          <DialogContentText
            id="scroll-dialog-description"
            ref={descriptionElementRef}
            tabIndex={-1}
          >
            <AszfComponent />
          </DialogContentText>
        </DialogContent>
      </Dialog>
    </div>
  );
}
