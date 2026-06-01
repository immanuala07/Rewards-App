import { Button, Grid, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow, Typography } from "@mui/material";
import KeyboardBackspaceOutlinedIcon from '@mui/icons-material/KeyboardBackspaceOutlined';
import { useNavigate, useParams } from "react-router-dom";
import { useTransactions } from "../hooks/useTransactions";
import { groupTransactionsByCustomerId } from "../utils/aggregateTransactionHelper";
import { useMemo, useState } from "react";
import { calculateRewardPoints } from "../utils/rewardPointsCalculator";
import "../styles/global.css";

const TransactionDetails = (() => {

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const { id, month } = useParams();
  const navigate = useNavigate();

  const { data, loading, error } = useTransactions();
  const groupedTransactionsByMonth = useMemo(() => groupTransactionsByCustomerId(data), [data]);
  const customerMonthlyTransactions = groupedTransactionsByMonth[id];
  const monthlyTransactions = customerMonthlyTransactions?.monthlyTransactions[month]?.transactions || [];

  /**
   * Function to handle page change in the transaction details table.
   * @param {*} event event object from the pagination component.
   * @param {*} newPage  the new page number to navigate to.
   */
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  /**
   * Function to handle change in the number of rows per page in the transaction details table.
   * @param {*} event event object from the pagination component.
   */
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <div className="container">
      {loading && <Typography variant="body1">Loading transactions details...</Typography>}
      {error && <Typography variant="body1" color="error">No transactions found for this customer.</Typography>}

      {!loading && !error && monthlyTransactions.length > 0 &&
        <>
          <Typography variant="h5">Transaction Details for Customer {id} in {month}</Typography>
          <TableContainer component={Paper} className="table-container">
            <Table sx={{ minWidth: 650 }} aria-label="customer rewards table">
              <TableHead>
                <TableRow>
                  <TableCell>Date</TableCell>
                  <TableCell>Amount</TableCell>
                  <TableCell>Reward Points</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {monthlyTransactions
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((transaction) => (
                    <TableRow
                      key={id}
                      sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                    >
                      <TableCell component="th" scope="row">{transaction.transactionDate}</TableCell>
                      <TableCell>${transaction.amount}</TableCell>
                      <TableCell>{calculateRewardPoints(transaction.amount)}</TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
            <TablePagination
              rowsPerPageOptions={[5, 10, 20]}
              component="div"
              count={monthlyTransactions.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
            />
          </TableContainer>
        </>
      }

      {!loading && <Grid spacing={1} direction="column" container>
        <Grid item>
          <Button variant="text" onClick={() => navigate(`/customer/${id}`)}><KeyboardBackspaceOutlinedIcon variant="outlined" color="primary" />Back to Monthly Transactions Breakdown</Button>
        </Grid>
        <Grid item>
          <Button variant="text" onClick={() => navigate(`/`)}><KeyboardBackspaceOutlinedIcon variant="outlined" color="primary" />Back to Dashboard</Button>
        </Grid>
      </Grid>}
    </div>
  );
});

export default TransactionDetails;
