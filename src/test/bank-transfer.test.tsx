import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { BankTransferCard } from "@/routes/donate";

// Obviously fake numbers: tests never use the church's real account.
const sample = {
  bankName: "Example Bank",
  accountName: "Example Church",
  accountNumber: "1234567890",
  routingNumber: "000000000",
};

describe("Bank transfer card", () => {
  afterEach(() => vi.restoreAllMocks());

  it("shows the bank, account name, account number and routing number", () => {
    render(<BankTransferCard details={sample} />);

    expect(screen.getByText("Example Bank")).toBeInTheDocument();
    expect(screen.getByText("Example Church")).toBeInTheDocument();
    expect(screen.getByText("1234567890")).toBeInTheDocument();
    expect(screen.getByText("000000000")).toBeInTheDocument();
  });

  it("copies the account name when its copy button is pressed", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });
    render(<BankTransferCard details={sample} />);

    fireEvent.click(screen.getByRole("button", { name: "Copy Account name" }));

    expect(writeText).toHaveBeenCalledWith("Example Church");
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Account name copied" })).toBeInTheDocument(),
    );
  });

  it("copies the account number when its copy button is pressed", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });
    render(<BankTransferCard details={sample} />);

    fireEvent.click(screen.getByRole("button", { name: "Copy Account number" }));

    expect(writeText).toHaveBeenCalledWith("1234567890");
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Account number copied" })).toBeInTheDocument(),
    );
  });

  it("copies every detail at once with Copy all details", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });
    render(<BankTransferCard details={sample} />);

    fireEvent.click(screen.getByRole("button", { name: "Copy all details" }));

    expect(writeText).toHaveBeenCalledWith(
      [
        "Bank: Example Bank",
        "Account name: Example Church",
        "Account number: 1234567890",
        "Routing number (ACH): 000000000",
      ].join("\n"),
    );
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "All details copied" })).toBeInTheDocument(),
    );
  });

  it("asks people to get in touch while the numbers are not filled in", () => {
    render(<BankTransferCard details={{ ...sample, accountNumber: "", routingNumber: "" }} />);

    expect(screen.getByText("Bank details are on their way")).toBeInTheDocument();
    expect(screen.queryByText("Account number")).not.toBeInTheDocument();
  });
});
