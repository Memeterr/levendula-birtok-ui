import { Grid } from "@mui/material";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import * as React from "react";

export default function AboutUs() {
  return (
    <Grid
      container
      direction={{
        xs: "column",
        sm: "column",
        md: "row",
        lg: "row",
        xl: "row",
      }}
      justifyContent={"center"}
      alignItems={"center"}
      sx={{
        mt: { xs: 5, sm: 5, md: 5, lg: 15, xl: 15 },
        mb: { xs: 10, sm: 0, md: 0, lg: 0, xl: 0 },
        pl: { xs: 0, sm: 0, md: 1, lg: 15, xl: 15 },
        pr: { xs: 0, sm: 0, md: 1, lg: 15, xl: 15 },
      }}
    >
      <Grid
        container
        item
        xs={6}
        direction={"column"}
        justifyContent={"center"}
        alignItems={"center"}
        height={{
          xs: "440px",
          sm: "450px",
          md: "310px",
          lg: "400px",
          xl: "440px",
        }} // dimensions 1623 x 1080
        width={{
          xs: "300px",
          sm: "470px",
          md: "470px",
          lg: "470px",
          xl: "470px",
        }}
        position={"relative"}
      >
        <Box
          top="0"
          left="0"
          position={"relative"}
          display={"flex"}
          alignItems={"center"}
          justifyContent={"center"}
          width="100%"
          height={{ xs: "200px", sm: "290px", md: "100%" }}
          sx={{ zIndex: 150, margin: 1 }}
        >
          <Box
            position={"absolute"}
            component="img"
            objectFit={"cover"}
            display="block"
            maxWidth="100%"
            maxHeight="100%"
            width="auto"
            height="auto"
            src={"./20210629-DSC_6697.jpg"}
            sx={{ zIndex: 150, pr: 2 }}
          />
        </Box>

        <Box
          position="absolute"
          sx={{
            width: "90%",
            height: "90%",
            top: 0,
            left: 0,
            zIndex: 100,
            backgroundColor: "primary.dark",
          }}
        />
        <Box
          position="absolute"
          sx={{
            width: "70%",
            height: "40%",
            bottom: 0,
            right: 0,
            zIndex: 100,
            backgroundColor: "primary.light",
          }}
        />
      </Grid>
      <Grid
        container
        item
        xs={6}
        direction={"column"}
        sx={{
          mt: { xs: 2, sm: 2, md: 0, lg: 0, xl: 0 },
          pl: { xs: 1, sm: 1, md: 5, lg: 5, xl: 5 },
          pr: { xs: 1, sm: 1, md: 5, lg: 0, xl: 0 },
        }}
      >
        <Grid container item xs={6} direction={"row"} alignItems={"center"}>
          <Typography variant={"h4"} sx={{ pb: 2 }}>
            Bemutatkozás
          </Typography>
        </Grid>
        <Grid
          container
          item
          xs={6}
          direction={"row"}
          alignItems={"center"}
          justifyContent={"center"}
        >
          <Typography>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum.
          </Typography>
        </Grid>
      </Grid>
    </Grid>
  );
}
