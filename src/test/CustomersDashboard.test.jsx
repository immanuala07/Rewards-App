import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import CustomersDashboard from "../components/CustomersDashboard";

// Mock hooks and utils
vi.mock("../hooks/useTransactions", () => ({
  useTransactions: () => ({
    loading: false,
    error: "",
    data: [
      { customerId: "C001", transactionId: "T001", amount: 100, rewardPoints: 50 },
      { customerId: "C003", transactionId: "T002", amount: 200, rewardPoints: 150 },
      { customerId: "C002", transactionId: "T003", amount: 300, rewardPoints: 200 },
    ],
  }),
}));

vi.mock("../utils/aggregateTransactionHelper", () => ({
  groupTransactionsByCustomerId: (transactions) => {
    return {
      C001: {
        numberOfTransactions: 2,
        totalAmount: 300,
        totalRewardPoints: 200,
      },
      C002: {
        numberOfTransactions: 1,
        totalAmount: 300,
        totalRewardPoints: 200,
      },
    };
  },
}));

// Mock react-router navigate
vi.mock("react-router-dom", () => ({
  useNavigate: () => vi.fn(),
}));

describe("CustomersDashboard", () => {
  it("renders summary card with totals", () => {
    render(<CustomersDashboard />);

    expect(screen.getByText(/Total Customer:/)).toBeInTheDocument();
    expect(screen.getByText(/Total Transactions:/)).toBeInTheDocument();
    expect(screen.getByText(/Total Amount Spent:/)).toBeInTheDocument();
    expect(screen.getByText(/Total Reward Points:/)).toBeInTheDocument();
  });

  it("renders table rows for customers", () => {
    render(<CustomersDashboard />);

    expect(screen.getByText(/Total Amount Spent: \$600.00/)).toBeInTheDocument();
expect(screen.getAllByText("$300.00")).toHaveLength(2);
  });
});
