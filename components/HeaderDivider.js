import Box from "@mui/material/Box";
import * as React from "react";

export default function HeaderDivider() {
  return (
    <div>
      <Box
        component="img"
        position="absolute"
        left="0"
        bottom={"0"}
        sx={{
          height: { xs: 20, sm: 30, md: 40, lg: 50, xl: 70 },
          width: "100%",
          zIndex: 300,
        }}
        src="./wavesNegative2.svg"
        alt={"Waves under header"}
      />
      <Box
        component="img"
        position="absolute"
        left="0"
        bottom="0"
        sx={{
          opacity: 0.6,
          height: { xs: 25, sm: 40, md: 60, lg: 70, xl: 100 },
          width: "100%",
          zIndex: 300,
        }}
        src="./wavesNegative.svg"
        alt={"Waves under header"}
      />
      <Box
        component="img"
        position="absolute"
        left="0"
        bottom="0"
        sx={{
          transform: "scaleY(-1)",
          opacity: 0.7,
          height: { xs: 25, sm: 40, md: 60, lg: 70, xl: 70 },
          width: "100%",
          zIndex: 300,
        }}
        src="./waves.svg"
        alt={"Waves under header"}
      />
      <Box
        component="img"
        position="absolute"
        left="0"
        bottom={"0"}
        sx={{
          transform: "scaleY(-1)",
          opacity: 0.3,
          height: { xs: 20, sm: 30, md: 40, lg: 40, xl: 50 },
          width: "100%",
          zIndex: 300,
        }}
        src="./waves2.svg"
        alt={"Waves under header"}
      />
    </div>
  );
}
