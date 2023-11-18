import Box from "@mui/material/Box";
import * as React from "react";
import { useEffect, useState } from "react";
import Typography from "@mui/material/Typography";
import CloseIcon from "@mui/icons-material/Close";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Link from "next/link";
import { getCookie, setCookie } from "cookies-next";

export default function CookieConsent() {
  const [cookieStored, setCookieStored] = useState(false);
  const handleClose = () => {
    setCookie("isCookiePopupClosed", true);
    setCookieStored(true);
  };

  useEffect(() => {
    const cookie = getCookie("isCookiePopupClosed");
    if (cookie === undefined) {
      setCookieStored(false);
    } else {
      setCookieStored(true);
    }
  }, [cookieStored]);

  return (
    <>
      {!cookieStored && (
        <Box
          sx={{
            position: "fixed",
            zIndex: 10000,
            bottom: 0,
            left: 0,
            height: {
              xs: "100px",
              sm: "50px",
              md: "50px",
              lg: "50px",
              xl: "50px",
            },
            width: "100%",
            overflow: "auto",
            mb: 1,
          }}
        >
          <Paper
            sx={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "secondary.main",
              opacity: 0.95,
              ml: { xs: 0.5, sm: 0.5, md: 15, lg: 15, xl: 15 },
              mr: { xs: 10, sm: 10, md: 15, lg: 15, xl: 15 },
            }}
          >
            <Typography color={"white"} sx={{ ml: 2 }}>
              Ez a weboldal sütiket használ annak érdekében, hogy Ön a lehető
              legjobb felhasználói élményben részesüljön.
            </Typography>

            <Typography
              color={"primary.highlighted"}
              sx={{ ml: 1, textDecoration: "underline" }}
            >
              <Link href={"/cookie"} color={"inherit"}>
                Tudjon Meg Többet
              </Link>
            </Typography>

            <IconButton
              sx={{ color: "white", mt: 0.5, mb: 0.5, mr: 0, ml: "auto" }}
              onClick={handleClose}
            >
              <CloseIcon />
            </IconButton>
          </Paper>
        </Box>
      )}
    </>
  );
}
