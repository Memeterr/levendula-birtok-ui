import * as React from "react";
import { useEffect } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import OrderRow from "./OrderRow";
import { StyledTableCell } from "../StyledTableCell";
import TablePagination from "@mui/material/TablePagination";
import TablePaginationActions from "../TablePaginationActions";
import TableFooter from "@mui/material/TableFooter";
import TableCell from "@mui/material/TableCell";

export default function OrderAdminTable({ orders, products }) {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);

  const [controlledOrders, setControlledOrders] = React.useState(orders);
  const [controlledProducts, setControlledProducts] = React.useState(products);

  // Avoid a layout jump when reaching the last page with empty rows.
  const emptyRows =
    page > 0 ? Math.max(0, (1 + page) * rowsPerPage - orders.length) : 0;

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  useEffect(() => {
    //TODO error on console when table edited
    setControlledOrders(orders);
    setControlledProducts(products);
  }, [orders]);

  return (
    <TableContainer component={Paper}>
      <Table aria-label="collapsible table">
        <TableHead>
          <TableRow>
            <StyledTableCell />
            <StyledTableCell>Rendelésszám</StyledTableCell>
            <StyledTableCell>Név</StyledTableCell>
            <StyledTableCell>Email</StyledTableCell>
            <StyledTableCell>Telefonszám</StyledTableCell>
            <StyledTableCell>Szállítási mód</StyledTableCell>
            <StyledTableCell>Szállítási cím</StyledTableCell>
            <StyledTableCell /*align="right"*/>Végösszeg</StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {(rowsPerPage > 0
            ? controlledOrders.slice(
                page * rowsPerPage,
                page * rowsPerPage + rowsPerPage,
              )
            : controlledOrders
          ).map((order) => (
            <OrderRow key={order.id} row={order} products={products} />
          ))}
          {emptyRows > 0 && (
            <TableRow style={{ height: 53 * emptyRows }}>
              <TableCell colSpan={8} />
            </TableRow>
          )}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TablePagination
              labelRowsPerPage={"Megjelenített sorok száma:"}
              rowsPerPageOptions={[5, 10, 25, { label: "Összes", value: -1 }]}
              colSpan={8}
              count={controlledOrders.length}
              rowsPerPage={rowsPerPage}
              page={page}
              SelectProps={{
                inputProps: {
                  "aria-label": "rows per page",
                },
                native: true,
              }}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              ActionsComponent={TablePaginationActions}
            />
          </TableRow>
        </TableFooter>
      </Table>
    </TableContainer>
  );
}
