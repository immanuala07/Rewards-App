import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import TransactionDetails from "../components/TransactionDetails";

// Mock react-router
vi.mock("react-router-dom", () => ({
  useParams: () => ({ id: "C001", month: "March 2026" }),
  useNavigate: () => vi.fn(),
}));

// Mock useTransactions hook
vi.mock("../hooks/useTransactions", () => ({
  useTransactions: () => ({
    loading: false,
    error: "",
    data: [
      { customerId: "C001", transactionId: "T001", amount: 100, transactionDate: "2026-03-01" },
      { customerId: "C002", transactionId: "T002", amount: 200, transactionDate: "2026-03-15" },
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
            transactions: [
              { transactionDate: "2026-03-01", amount: 100 },
              { transactionDate: "2026-03-15", amount: 200 },
            ],
          },
        },
      },
    };
  },
}));

// Mock reward points calculator
vi.mock("../utils/rewardPointsCalculator", () => ({
  calculateRewardPoints: (amount) => (amount > 100 ? amount - 100 : 0),
}));

describe("TransactionDetails Component", () => {
  it("renders transaction details for a customer in a month", () => {
    render(<TransactionDetails />);

    // Heading
    expect(
      screen.getByText(/Transaction Details for Customer C001 in March 2026/i)
    ).toBeInTheDocument();

    // Table headers
    expect(screen.getByText("Date")).toBeInTheDocument();
    expect(screen.getByText("Amount")).toBeInTheDocument();
    expect(screen.getByText("Reward Points")).toBeInTheDocument();

    // Transactions
    expect(screen.getByText("2026-03-01")).toBeInTheDocument();
    expect(screen.getByText("$100")).toBeInTheDocument();
    expect(screen.getByText("0")).toBeInTheDocument();

    expect(screen.getByText("2026-03-15")).toBeInTheDocument();
    expect(screen.getByText("$200")).toBeInTheDocument();
    expect(screen.getByText("100")).toBeInTheDocument();
  });

  it("renders back buttons", () => {
    render(<TransactionDetails />);
    expect(
      screen.getByRole("button", { name: /Back to Monthly Transactions Breakdown/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Back to Dashboard/i })
    ).toBeInTheDocument();
  });
});
