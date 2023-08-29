import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import Link from "next/link";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { Badge, Slide, useScrollTrigger } from "@mui/material";
import { useEffect, useState } from "react";
import { getCartProductQuantitySum } from "../utils/ShoppingCartUtils";

const pages = [
  { id: 0, name: "Főoldal", link: "/" },
  { id: 1, name: "Levendulaszüret", link: "/levendulaszuret" },
  { id: 2, name: "Termékek", link: "/termekek" },
  { id: 3, name: "Szolgáltatások", link: "/szolgaltatasok" },
  { id: 4, name: "Rólunk", link: "/rolunk" },
  { id: 5, name: "Galéria", link: "/galeria" },
  { id: 6, name: "Kapcsolat", link: "/kapcsolat" },
];

function ResponsiveAppBar() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [cartQuantity, setCartQuantity] = useState(0);

  useEffect(() => {
    setCartQuantity(getCartProductQuantitySum());
    const listenStorageChange = () => {
      setCartQuantity(getCartProductQuantitySum());
    };
    window.addEventListener("storage", listenStorageChange);
    return () => window.removeEventListener("storage", listenStorageChange);
  }, []);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  function HideOnScroll(props) {
    const { children } = props;

    const trigger = useScrollTrigger();

    return (
      <Slide appear={false} in={!trigger}>
        {children}
      </Slide>
    );
  }

  return (
    // <HideOnScroll>
    <AppBar position="sticky" margin="0" sx={{ zIndex: 500 }}>
      <Container maxWidth="xl" sx={{ padding: { xs: 0 } }}>
        <Toolbar>
          <Link href="/">
            <Box
              component="img"
              sx={{
                height: 60,
                width: 300,
                maxHeight: { xs: 167, md: 167 },
                maxWidth: { xs: 230, md: 250 },
                display: { xs: "flex", md: "flex" },
                padding: { xs: 0 },
              }}
              alt="The house from the offer."
              src="./logo.png"
            />
          </Link>

          <Box
            sx={{ flexGrow: 1, display: { xs: "flex", lg: "none" } }}
            justifyContent="flex-end"
            alignItems={"center"}
          >
            <a href="/pages/termekek#rendeles">
              <IconButton>
                <Badge badgeContent={cartQuantity} color="secondary" showZero>
                  <ShoppingCartOutlinedIcon size="small" sx={{ color: "#000" }}>
                    <MenuIcon />
                  </ShoppingCartOutlinedIcon>
                </Badge>
              </IconButton>
            </a>
            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              color="inherit"
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "right",
              }}
              keepMounted
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{
                display: { xs: "block", lg: "none" },
              }}
            >
              {pages.map((page) => (
                <MenuItem key={page.id} onClick={handleCloseNavMenu}>
                  <Link href={page.link}>
                    <Typography textAlign="center">{page.name}</Typography>
                  </Link>
                </MenuItem>
              ))}
            </Menu>
          </Box>

          <Box
            sx={{ flexGrow: 1, display: { xs: "none", lg: "flex" }, ml: 2 }}
            justifyContent="flex-end"
          >
            {pages.map((page) => (
              <Link key={page.id} href={page.link}>
                <Button
                  onClick={handleCloseNavMenu}
                  sx={{ my: 1, mt: 2, color: "white", display: "block" }}
                >
                  {page.name}
                </Button>
              </Link>
            ))}
          </Box>
          <Typography
            variant={"h5"}
            color={"white"}
            sx={{ pl: 1, pr: 1, display: { xs: "none", lg: "flex" } }}
          >
            |
          </Typography>

          <a href="/pages/termekek#rendeles">
            <Button
              endIcon={
                <Badge badgeContent={cartQuantity} color="secondary" showZero>
                  <ShoppingCartOutlinedIcon fontSize={"medium"} />
                </Badge>
              }
              sx={{
                my: 1,
                mt: 2,
                color: "white",
                display: { xs: "none", lg: "flex" },
              }}
            >
              Kosár
            </Button>
          </a>
        </Toolbar>
      </Container>
    </AppBar>
    //</HideOnScroll>
  );
}
export default ResponsiveAppBar;
