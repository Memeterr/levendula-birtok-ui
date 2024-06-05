import { Grid } from "@mui/material";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import * as React from "react";
import CircularProgress from "@mui/material/CircularProgress";

export default function HarvestInfos({ harvestInfos }) {
  function determineEven(key) {
    return key % 2 === 0;
  }

  function determineOdd(key) {
    return key % 2 === 1;
  }

  return (
    <Grid
      container
      direction={"column"}
      justifyContent={"center"}
      alignItems={"center"}
      sx={{
        mt: { xs: 10, sm: 15, md: 15, lg: 20, xl: 20 },
        mb: { xs: 0, sm: 0, md: 15, lg: 15, xl: 15 },
      }}
    >
      {typeof harvestInfos !== "undefined" && harvestInfos.length > 0 ? (
        harvestInfos.map((info, index) => (
          <Grid
            key={index}
            container
            item
            direction={{
              xs: "column",
              sm: "column",
              md: determineEven(index) ? "row" : "row-reverse",
              lg: determineEven(index) ? "row" : "row-reverse",
              xl: determineEven(index) ? "row" : "row-reverse",
            }}
            justifyContent={"center"}
            alignItems={"center"}
            sx={{
              mb: 8,
            }}
          >
            <Grid
              container
              item
              xs={4}
              direction={"column"}
              justifyContent={"center"}
              alignItems={"center"}
              sx={{
                pl: { xs: 1, sm: 1, md: 0, lg: 0, xl: 0 },
                pr: { xs: 1, sm: 1, md: 0, lg: 0, xl: 0 },
              }}
            >
              <Box
                top="0"
                left="0"
                component="img"
                height="100%"
                width="100%"
                maxHeight={"430px"}
                src={info.imgPath}
                alt={info.title}
                sx={{
                  borderRadius: "20px",
                  objectFit: "cover",
                }}
              />
            </Grid>
            <Grid container item xs={5} direction={"column"}>
              <Typography
                variant={"h4"}
                textAlign={determineEven(index) ? "left" : "right"}
                sx={{
                  mt: { xs: 3, sm: 3, md: 0, lg: 0, xl: 0 },
                  mb: { xs: 1, sm: 1, md: 1, lg: 1, xl: 1 },
                  pr: determineEven(index) ? 0 : 2,
                  pl: determineEven(index) ? 2 : 0,
                  color: "primary.dark",
                }}
              >
                {info.title}
              </Typography>

              {info.description.includes("melynek ára:") ? (
                <>
                  <Typography
                    textAlign={determineEven(index) ? "left" : "right"}
                    sx={{
                      pr: determineEven(index) ? 0 : 2,
                      pl: determineEven(index) ? 2 : 0,
                    }}
                  >
                    {info.description.split(":")[0].concat(":")}
                  </Typography>

                  <Box
                    sx={{
                      mt: 1,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "end",
                    }}
                  >
                    <Typography
                      textAlign={"left"}
                      style={{
                        whiteSpace: "pre-line",
                      }}
                      sx={{
                        maxWidth: "200px",
                        pr: determineEven(index) ? 0 : 2,
                        pl: determineEven(index) ? 2 : 0,
                      }}
                    >
                      {info.description.split(":")[1]}
                    </Typography>
                  </Box>
                </>
              ) : (
                <Typography
                  textAlign={determineEven(index) ? "left" : "right"}
                  style={{
                    whiteSpace: "pre-line",
                    // textJustify: "inter-word",
                    // textAlign: "justify",
                  }}
                  sx={{
                    pr: determineEven(index) ? 0 : 2,
                    pl: determineEven(index) ? 2 : 0,
                  }}
                >
                  {info.description}
                  {/*<div dangerouslySetInnerHTML={{ __html: info.body.html }} />*/}
                </Typography>
              )}
            </Grid>
          </Grid>
        ))
      ) : (
        <CircularProgress />
      )}
    </Grid>
  );
}
