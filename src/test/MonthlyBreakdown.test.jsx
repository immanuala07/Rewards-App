import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import MonthlyBreakdown from "../components/MonthlyBreakdown";

// Mock react-router
vi.mock("react-router-dom", () => ({
  useParams: () => ({ id: "C001" }),
  useNavigate: () => vi.fn(),
  Link: ({ children, ...props }) => <a {...props}>{children}</a>,
}));

// Mock useTransactions hook
vi.mock("../hooks/useTransactions", () => ({
  useTransactions: () => ({
    loading: false,
    error: "",
    data: [
      { customerId: "C001", transactionId: "T001", amount: 100 },
      { customerId: "C002", transactionId: "T002", amount: 200 },
    ],
  }),
}));

// Mock grouping helper
vi.mock("../utils/aggregateTransactionHelper", () => ({
  groupTransactionsByCustomerId: (transactions) => {
    return {
      C001: {
        monthlyTransactions: {
          "March 2026": {
            numberOfTransactions: 2,
            totalAmount: 300,
            totalRewardPoints: 250,
          },
        },
      },
    };
  },
}));

describe("MonthlyBreakdown Component", () => {
  it("renders monthly breakdown for a customer", () => {
    render(<MonthlyBreakdown />);
    expect(
      screen.getByText(/Monthly Transactions Breakdown for Customer ID: C001/i)
    ).toBeInTheDocument();
    expect(screen.getByText("March 2026")).toBeInTheDocument();
    expect(screen.getByText(/Number of Transactions: 2/i)).toBeInTheDocument();
    expect(screen.getByText(/Total Amount: \$300.00/i)).toBeInTheDocument();
    expect(screen.getByText(/Total Reward Points: 250/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /View Transactions/i })).toBeInTheDocument();
    expect(screen.getByText(/Back to Dashboard/i)).toBeInTheDocument();
  });
});
