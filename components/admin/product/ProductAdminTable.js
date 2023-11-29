import * as React from "react";
import { useEffect, useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import CircularProgress from "@mui/material/CircularProgress";
import { loadProducts } from "../../../lib/load-cms";
import { StyledTableCell } from "../StyledTableCell";
import { StyledTableRow } from "../StyledTableRow";

export default function ProductAdminTable() {
  const [products, setProducts] = useState([]);

  useEffect(async () => {
    setProducts(await loadProducts());
  }, [products.length]);

  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 700 }} aria-label="customized table">
        <TableHead>
          <TableRow>
            <StyledTableCell>Termék neve</StyledTableCell>
            <StyledTableCell>Azonosító</StyledTableCell>
            <StyledTableCell>Ára</StyledTableCell>
            <StyledTableCell>Készlet</StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {products.length > 0 ? (
            products.map((product) => (
              <StyledTableRow key={product.id}>
                <StyledTableCell component="th" scope="row">
                  {product.name}
                </StyledTableCell>
                <StyledTableCell>{product.uniqueName}</StyledTableCell>
                <StyledTableCell>{product.price}&nbsp;Ft</StyledTableCell>
                <StyledTableCell>{product.quantity}&nbsp;db</StyledTableCell>
                <StyledTableCell>{product.quantity}&nbsp;db</StyledTableCell>
              </StyledTableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                align="center"
                colSpan={4}
                rowSpan={1}
                component="th"
                scope="row"
              >
                <CircularProgress />
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
