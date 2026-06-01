import { Button, Grid, Paper, Typography } from "@mui/material";
import KeyboardBackspaceOutlinedIcon from '@mui/icons-material/KeyboardBackspaceOutlined';
import { Link, useNavigate, useParams } from "react-router-dom";
import { useTransactions } from "../hooks/useTransactions";
import { groupTransactionsByCustomerId } from "../utils/aggregateTransactionHelper";
import { useMemo } from "react";
import "../styles/global.css";

const MonthlyBreakdown = (() => {
    const { id } = useParams();
    const { data, loading, error } = useTransactions();
    const groupedTransactionsByMonth = useMemo(() => groupTransactionsByCustomerId(data), [data]);
    const customerMonthlyTransactions = groupedTransactionsByMonth[id];
    const navigate = useNavigate();

    return (
    <div className="container">
            {loading && <Typography variant="body1">Loading transactions details...</Typography>}
            {error && <Typography variant="body1" color="error">No transactions found for this customer.</Typography>}
            {!loading && !error && customerMonthlyTransactions && (
                <>
                    <Typography variant="h6">Monthly Transactions Breakdown for Customer ID: {id}</Typography>
                    {Object.entries(customerMonthlyTransactions.monthlyTransactions).map(([month, details]) => (
                        <Paper key={month} elevation={2} sx={{ padding: 2, marginTop: 2 }}>
                            <Grid container spacing={5}>
                                <Grid item md={12} sx={{ minWidth: "49%", display: "flex", flexDirection: "column", gap: 1}}>
                                    <Typography variant="subtitle1">{month}</Typography>
                                    <Typography variant="body2">Number of Transactions: {details.numberOfTransactions}</Typography>
                                    <Typography variant="body2">Total Amount: ${details.totalAmount.toFixed(2)}</Typography>
                                    <Typography variant="body2">Total Reward Points: {details.totalRewardPoints}</Typography>
                                </Grid>
                                <Grid item sx={{ minWidth: "48%", display: "flex", justifyContent: "flex-end" }}>
                                    <Button variant="contained" onClick={() => navigate(`/customer/${id}/${month}`)}>View Transactions</Button>
                                </Grid>
                            </Grid>
                        </Paper>
                    ))}
                    <Link to="/" style={{ marginTop: "1rem", display: "inline-block" }}>
                        <Button variant="text" color="primary"><KeyboardBackspaceOutlinedIcon variant="outlined" color="primary" /> Back to Dashboard</Button>
                    </Link>
                </>)}


        </div>
    );
});

export default MonthlyBreakdown;