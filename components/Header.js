import Typography from "@mui/material/Typography";
import * as React from "react";
import { Grid } from "@mui/material";
import Box from "@mui/material/Box";
import HeaderDivider from "./HeaderDivider";

export default function Header({ title, subtitle = "" }) {
  return (
    <div>
      <Grid
        id="back-to-top-anchor"
        container
        position={"relative"}
        width={"100%"}
        sx={{ height: { xs: "500px", sm: "600px", md: "700px" } }}
      >
        <Typography
          gutterBottom
          position="absolute"
          width="100%"
          top="25%"
          color="white"
          backgroundColor="none"
          sx={{
            textAlign: "center",
            zIndex: 200,
            justifyContent: "center",
            display: "flex",
            typography: { xs: "h1", sm: "h1", md: "h1", lg: "h1", xl: "h1" },
            pl: 5,
            pr: 5,

            //   Font styling
            mixBlendMode: "overlay",
            fontWeight: 900,
            textTransform: "uppercase",
            letterSpacing: "8px",
            lineHeight: "1em",
            textShadow: "0px 0px 10px rgba(0,0,0,0.3)",
          }}
        >
          {title}
        </Typography>

        <Typography
          gutterBottom
          position="absolute"
          width="100%"
          top="40%"
          color="white"
          backgroundColor="none"
          sx={{
            textAlign: "center",
            zIndex: 200,
            justifyContent: "center",
            display: "flex",
            typography: { xs: "h2", sm: "h2", md: "h2", lg: "h2", xl: "h2" },
            pl: 5,
            pr: 5,

            //   Font styling
            mixBlendMode: "overlay",
            fontWeight: 900,
            textTransform: "uppercase",
            letterSpacing: "8px",
            lineHeight: "1em",
            textShadow: "0px 0px 10px rgba(0,0,0,0.3)",
          }}
        >
          {subtitle}
        </Typography>

        <Box
          top="0"
          left="0"
          position={"absolute"}
          component="img"
          height="100%"
          width="100%"
          src="/01.jpg"
          alt={"Fejléc"}
          sx={{
            objectFit: "cover",
          }}
        />

        {/* Cover overlay */}
        <Box
          position="absolute"
          sx={{
            width: "100%",
            height: "100%",
            top: 0,
            zIndex: 150,
            backgroundColor: "primary.dark",
            opacity: 0.5,
          }}
        />

        <HeaderDivider />
      </Grid>
    </div>
  );
}
