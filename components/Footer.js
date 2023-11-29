import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import FacebookRoundedIcon from "@mui/icons-material/FacebookRounded";
import InstagramIcon from "@mui/icons-material/Instagram";
import * as React from "react";
import { Grid } from "@mui/material";
import Divider from "@mui/material/Divider";
import Link from "next/link";

function Footer() {
  return (
    <footer>
      <Grid
        container
        direction="column"
        sx={{
          backgroundColor: "#c6addb",
          borderTop: "1px solid black",
          width: "100%",
        }}
      >
        <Grid
          item
          container
          xs={12}
          md={0}
          direction={"column"}
          sx={{
            alignItems: "center",
            justifyContent: "center",
            display: {
              xs: "flex",
              sm: "flex",
              md: "none",
              lg: "none",
              xl: "none",
            },
          }}
        >
          <a
            rel="noopener noreferrer"
            target="_blank"
            href="https://www.facebook.com/szarvasilevendulabirtok/"
          >
            <FacebookRoundedIcon
              style={{ cursor: "pointer" }}
              sx={{ fontSize: 50, color: "secondary.dark", mt: 3, mb: 1 }}
            />
          </a>
          <Typography textAlign={"center"} sx={{ mr: 1, mt: 1 }}>
            Kövesd facebook oldalunkat, ahol friss információkat tudhatsz meg
            rólunk és a Levendula Birtokról!
          </Typography>
          <Box
            component="img"
            sx={{
              height: 60,
              width: 300,
              maxHeight: { xs: 167, md: 167 },
              maxWidth: { xs: 250, md: 250 },
              display: { xs: "flex", md: "flex" },
              mb: 3,
              mt: 3,
            }}
            alt="Szarvasi Levendula Birtok logo"
            src="./logo.png"
          />
        </Grid>
        <Grid item container direction="row">
          <Grid
            item
            container
            direction="column"
            xs={6}
            md={4}
            sx={{
              alignItems: "center",
              justifyContent: "center",
              mb: { xs: 3, sm: 0 },
            }}
          >
            <Typography variant={"subtitle2"}>Fotók</Typography>
            <Box sx={{ mt: 1, display: "flex", alignItems: "center" }}>
              <Typography>Korbély Flóra</Typography>
              <a
                rel="noopener noreferrer"
                target="_blank"
                href="https://www.instagram.com/korbelyflora_photos/"
              >
                <InstagramIcon
                  sx={{ ml: 1, color: "secondary.dark" }}
                  style={{ cursor: "pointer" }}
                />
              </a>
            </Box>
            <Box sx={{ mt: 1, display: "flex", alignItems: "center" }}>
              <Typography>Babák Zoltán</Typography>
              <a
                rel="noopener noreferrer"
                target="_blank"
                href="https://www.facebook.com/babakzoltan"
              >
                <FacebookRoundedIcon
                  sx={{ ml: 1, color: "secondary.dark" }}
                  style={{ cursor: "pointer" }}
                />
              </a>
            </Box>
            <Typography sx={{ mt: 1 }} textAlign={"center"}>
              Levendula Birtok Csapata
            </Typography>
          </Grid>
          <Grid
            item
            container
            xs={0}
            md={4}
            direction={"column"}
            sx={{
              alignItems: "center",
              justifyContent: "center",
              display: {
                xs: "none",
                sm: "none",
                md: "flex",
                lg: "flex",
                xl: "flex",
              },
            }}
          >
            <a
              rel="noopener noreferrer"
              target="_blank"
              href="https://www.facebook.com/szarvasilevendulabirtok/"
            >
              <FacebookRoundedIcon
                style={{ cursor: "pointer" }}
                sx={{ fontSize: 50, color: "secondary.dark", mt: 3, mb: 1 }}
              />
            </a>
            <Typography textAlign={"center"} sx={{ mr: 1, mt: 1 }}>
              Kövesd facebook oldalunkat, ahol friss információkat tudhatsz meg
              rólunk és a Levendula Birtokról!
            </Typography>
            <Box
              component="img"
              sx={{
                height: 60,
                width: 300,
                maxHeight: { xs: 167, md: 167 },
                maxWidth: { xs: 250, md: 250 },
                display: { xs: "flex", md: "flex" },
                mb: 3,
                mt: 3,
              }}
              alt="Szarvasi Levendula Birtok logo"
              src="./logo.png"
            />
          </Grid>
          <Grid
            item
            container
            direction="column"
            xs={6}
            md={4}
            sx={{
              alignItems: "center",
              justifyContent: "center",
              mb: { xs: 3, sm: 0 },
            }}
          >
            <Typography variant={"subtitle2"} textAlign={"center"}>
              Hasznos információk
            </Typography>
            <Typography sx={{ mt: 1 }} textAlign={"center"}>
              <Link href={"/aszf"} color={"inherit"}>
                Általános Szerződési Feltételek (ÁSzF)
              </Link>
            </Typography>
            <Typography sx={{ mt: 1 }} textAlign={"center"}>
              <Link href={"/adatvedelmi-iranyelvek"} color={"inherit"}>
                Adatvédelmi irányelvek
              </Link>
            </Typography>
            <Typography sx={{ mt: 1 }} textAlign={"center"}>
              <Link href={"/cookie"} color={"inherit"}>
                Cookie tájékoztató
              </Link>
            </Typography>
          </Grid>
        </Grid>
        <Divider />
        <Grid item xs={12}>
          <Typography
            variant={"body2"}
            sx={{ textAlign: "center", pt: 2, pb: 2 }}
          >
            Copyright © 2023 | szarvasilevendulabirtok.hu | Minden jog
            fenntartva
          </Typography>
        </Grid>
      </Grid>
    </footer>
  );
}

export default Footer;
