import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

function Footer() {
  return (
    <footer>
      <Box
        sx={{
          bottom: "0",
          height: "100px",
          width: "100%",
          backgroundColor: "#a88abf",
          borderTop: "1px solid black",
        }}
      >
        <Typography sx={{ pt: "40px", textAlign: "center" }}>Footer</Typography>
      </Box>
    </footer>
  );
}

export default Footer;
