import * as React from "react";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import IconButton from "@mui/material/IconButton";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import Collapse from "@mui/material/Collapse";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Table from "@mui/material/Table";
import TableHead from "@mui/material/TableHead";
import TableBody from "@mui/material/TableBody";

export default function OrderRow({ row, products }) {
  const [open, setOpen] = React.useState(false);
  const [order, setOrder] = React.useState(row);
  const [orderedProducts, setOrderedProducts] = React.useState(
    order.products.map((p) => products.find((s) => s.id === p.id)),
  );

  function determineShipping(order) {
    if (
      (order.shippingAddress.zip !== "" || order.shippingAddress.city !== "",
      order.shippingAddress.street !== "")
    ) {
      return `${order.shippingAddress.zip} ${order.shippingAddress.city} ${order.shippingAddress.street}`;
    } else if (order.pickUpPoint !== "") {
      return `${order.pickUpPoint}`;
    } else {
      return "-";
    }
  }

  function getTotalPrice(order) {
    let sum = 0;
    orderedProducts.forEach((p) => {
      sum += order.products.find((a) => a.id === p.id).quantityInCart * p.price;
    });
    sum += order.carrier.price;
    return `${sum} Ft`;
  }

  return (
    <React.Fragment>
      <TableRow sx={{ "& > *": { borderBottom: "unset" } }}>
        <TableCell>
          <IconButton
            aria-label="expand row"
            size="small"
            onClick={() => setOpen(!open)}
          >
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
        <TableCell component="th" scope="row">
          <strong>{order.displayedId}</strong>
        </TableCell>
        <TableCell>{order.customerContact.name}</TableCell>
        <TableCell>{order.customerContact.email}</TableCell>
        <TableCell>{order.customerContact.phone}</TableCell>
        <TableCell>{order.carrier.name}</TableCell>
        <TableCell>{determineShipping(order)}</TableCell>
        <TableCell>{getTotalPrice(order)}</TableCell>
      </TableRow>
      <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ margin: 1 }}>
              <Typography variant="h6" gutterBottom component="div">
                Megrendelt termékek
              </Typography>
              <Table size="small" aria-label="purchases">
                <TableHead>
                  <TableRow>
                    <TableCell></TableCell>
                    <TableCell>Név</TableCell>
                    <TableCell>Mennyiség</TableCell>
                    <TableCell align="right">Ár</TableCell>
                    <TableCell align="right">Részösszeg</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {orderedProducts.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell component="th" scope="row">
                        <Box
                          component="img"
                          height="50px"
                          width="50px"
                          src={product.img.url}
                          alt={product.name}
                          sx={{
                            borderRadius: "5px",
                            objectFit: "cover",
                          }}
                        />
                      </TableCell>
                      <TableCell component="th" scope="row">
                        {product.name}
                      </TableCell>
                      <TableCell>
                        {
                          order.products.find((p) => p.id === product.id)
                            .quantityInCart
                        }{" "}
                        db
                      </TableCell>
                      <TableCell align="right">{product.price} Ft</TableCell>
                      <TableCell align="right">
                        {/*{Math.round(product.quantityInCart * order.price * 100) / 100}*/}
                        {order.products.find((p) => p.id === product.id)
                          .quantityInCart * product.price}{" "}
                        Ft
                      </TableCell>
                    </TableRow>
                  ))}
                  <TableRow>
                    <TableCell component="th" scope="row">
                      <Box
                        component="img"
                        height="50px"
                        width="50px"
                        src={"/placeholder.png"}
                        alt={"placeholder"}
                        sx={{
                          borderRadius: "5px",
                          objectFit: "cover",
                        }}
                      />
                    </TableCell>
                    <TableCell component="th" scope="row">
                      {order.carrier.name}
                    </TableCell>
                    <TableCell>1 db</TableCell>
                    <TableCell align="right">
                      {order.carrier.price} Ft
                    </TableCell>
                    <TableCell align="right">
                      {order.carrier.price} Ft
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </React.Fragment>
  );
}
