import Box from "@mui/material/Box";
import * as React from "react";

export default function HeaderDivider({ height }) {
  return (
    <div>
      <Box
        component="img"
        position="absolute"
        top={height - 98}
        left="0"
        sx={{
          top: {
            xs: height - 12,
            sm: height - 27,
            md: height - 37,
            lg: height - 47,
            xl: height - 67,
          },
          height: { xs: 15, sm: 30, md: 40, lg: 50, xl: 70 },
          width: "100%",
          zIndex: 300,
        }}
        alt="The house from the offer."
        src="./wavesNegative2.svg"
      />
      <Box
        component="img"
        position="absolute"
        top={height - 98}
        left="0"
        sx={{
          opacity: 0.6,
          top: {
            xs: height - 17,
            sm: height - 37,
            md: height - 57,
            lg: height - 67,
            xl: height - 97,
          },
          height: { xs: 20, sm: 40, md: 60, lg: 70, xl: 100 },
          width: "100%",
          zIndex: 300,
        }}
        alt="The house from the offer."
        src="./wavesNegative.svg"
      />
      <Box
        component="img"
        position="absolute"
        top={height - 98}
        left="0"
        sx={{
          transform: "scaleY(-1)",
          opacity: 0.7,
          top: {
            xs: height - 17,
            sm: height - 37,
            md: height - 57,
            lg: height - 67,
            xl: height - 67,
          },
          height: { xs: 20, sm: 40, md: 60, lg: 70, xl: 70 },
          width: "100%",
          zIndex: 300,
        }}
        alt="The house from the offer."
        src="./waves.svg"
      />
      <Box
        component="img"
        position="absolute"
        top={height - 98}
        left="0"
        sx={{
          transform: "scaleY(-1)",
          opacity: 0.3,
          top: {
            xs: height - 12,
            sm: height - 27,
            md: height - 37,
            lg: height - 37,
            xl: height - 47,
          },
          height: { xs: 15, sm: 30, md: 40, lg: 40, xl: 50 },
          width: "100%",
          zIndex: 300,
        }}
        alt="The house from the offer."
        src="./waves2.svg"
      />
    </div>
  );
}
