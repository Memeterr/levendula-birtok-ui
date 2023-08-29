import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import FacebookIcon from "@mui/icons-material/Facebook";
import * as React from "react";
import { Grid } from "@mui/material";

function Footer() {
  return (
    <footer>
      <Grid
        container
        direction="column"
        sx={{
          backgroundColor: "#a88abf",
          borderTop: "1px solid black",
          width: "100%",
        }}
      >
        <Grid item container direction="row">
          <Grid
            item
            container
            xs={0}
            md={4}
            sx={{
              pl: "8px",
              alignItems: "center",
              justifyContent: "flex-start",
              display: {
                xs: "none",
                sm: "flex",
                md: "flex",
                lg: "flex",
                xl: "flex",
              },
            }}
          >
            <Box
              component="img"
              sx={{
                height: 60,
                width: 300,
                maxHeight: { xs: 167, md: 167 },
                maxWidth: { xs: 250, md: 250 },
                display: { xs: "flex", md: "flex" },
              }}
              alt="The house from the offer."
              src="./logo.png"
            />
          </Grid>
          <Grid
            item
            container
            direction="column"
            xs={6}
            md={4}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography sx={{ mr: "8px" }}>Kövess minket!</Typography>
            <FacebookIcon />
          </Grid>
          <Grid
            item
            container
            direction="column"
            xs={6}
            md={4}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography sx={{ pt: "5px" }}>ÁSZF</Typography>
            <Typography>Adatvédelmi irányelvek</Typography>
            <Typography variant="body2" sx={{ pb: "5px", pt: "2px" }}>
              Fotók: ...
            </Typography>
          </Grid>
        </Grid>

        <Grid item xs={12}>
          <Typography sx={{ textAlign: "center" }}>
            Copyright © 2023 | szarvasilevendulabirtok.hu | Minden jog
            fenntartva
          </Typography>
        </Grid>
      </Grid>
    </footer>
  );
}

export default Footer;
