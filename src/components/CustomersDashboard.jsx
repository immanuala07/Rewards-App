import { Grid, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, Paper, TablePagination, Chip } from "@mui/material";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';

import { useTransactions } from "../hooks/useTransactions";
import { groupTransactionsByCustomerId } from "../utils/aggregateTransactionHelper";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/global.css";

const CustomersDashboard = (() => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const { loading, error, data } = useTransactions();
  const groupedTransactionsByCustomerId = useMemo(() => groupTransactionsByCustomerId(data), [data]);
  const navigate = useNavigate();


  const totalCustomers = new Set(data.map(transaction => transaction.customerId)).size;
  const totalTransactions = data.length;
  const totalAmount = data.reduce((sum, transaction) => sum + transaction.amount, 0);
  const totalPoints = Object.values(groupedTransactionsByCustomerId).reduce((sum, transaction) => sum + transaction.totalRewardPoints, 0);
  const customerIdArray = Object.keys(groupedTransactionsByCustomerId);

  /**
   * Handle page change for pagination
   * @param {*} event event object
   * @param {*} newPage new page number
   */
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  /**
   * Handle change in rows per page for pagination
   * @param {*} event event object
   */
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <div className="container">
      {!loading && (<>
        <Typography variant="h4">Customers Rewards Dashboard</Typography>
        <Typography variant="h6">Summary of reward points earned by customers in last three months.</Typography>
      </>)}
      {loading && <Typography variant="body1">Loading transactions details...</Typography>}

      {error && <Typography variant="body1" color="error">{error}</Typography>}

      {!loading && !error && data.length === 0 && <Typography variant="body1">No transactions found.</Typography>}

      {!loading && !error && data.length > 0 && (
        <>
          <Grid container spacing={3} className="overview-container">
            <Grid item xs={4} md={4}>
              <Card className="overview-card">
                <CardContent>
                  <Typography variant="subtitle2">Total Customer: {totalCustomers}</Typography>
                  <Typography variant="subtitle2">Total Transactions: {totalTransactions}</Typography>
                  <Typography variant="subtitle2">Total Amount Spent: ${totalAmount.toFixed(2)}</Typography>
                  <Typography variant="subtitle2">Total Reward Points: {totalPoints}</Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
          <Grid container direction="column" spacing={1} className="table-overview-container">
            <Grid item xs={12} md={12}>
              <Typography variant="body2" className="hint-text">Click on the respective customer id in the row to view monthly breakdown</Typography>
            </Grid>
            <Grid item xs={12} md={12}>
              <TableContainer component={Paper} className="table-container">
                <Table sx={{ minWidth: 650 }} aria-label="customer rewards table">
                  <TableHead>
                    <TableRow>
                      <TableCell>Customer ID</TableCell>
                      <TableCell>Number of Transactions</TableCell>
                      <TableCell>Total Amount</TableCell>
                      <TableCell>Total Reward Points</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {customerIdArray
                      .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                      .map((id) => (
                        <TableRow
                          key={id}
                          sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                        >
                          <TableCell component="th" scope="row"><Chip label={id} sx={{ "& .MuiChip-label": { textDecoration: "underline" } }} color="primary" variant="outlined" onClick={() => navigate(`/customer/${id}`)} /></TableCell>
                          <TableCell>{groupedTransactionsByCustomerId[id].numberOfTransactions}</TableCell>
                          <TableCell>${groupedTransactionsByCustomerId[id].totalAmount.toFixed(2)}</TableCell>
                          <TableCell>{groupedTransactionsByCustomerId[id].totalRewardPoints}</TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
                <TablePagination
                  rowsPerPageOptions={[5, 10, 20]}
                  component="div"
                  count={customerIdArray.length}
                  rowsPerPage={rowsPerPage}
                  page={page}
                  onPageChange={handleChangePage}
                  onRowsPerPageChange={handleChangeRowsPerPage}
                />
              </TableContainer>
            </Grid>
          </Grid>
        </>
      )}

    </div>
  );
});

export default CustomersDashboard;
