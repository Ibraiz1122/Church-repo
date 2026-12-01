import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { GivingForm } from "@/routes/give";

function renderForm() {
  render(<GivingForm />);
}

function clickSubmit() {
  fireEvent.click(screen.getByRole("button", { name: "Complete your gift" }));
}

describe("Giving form", () => {
  it("refuses to accept a gift of zero", () => {
    renderForm();

    fireEvent.change(screen.getByLabelText("Enter another amount"), { target: { value: "0" } });
    clickSubmit();

    expect(screen.getByText("Please choose or enter an amount.")).toBeInTheDocument();
    expect(screen.queryByText(/Thank you for a willing heart/)).not.toBeInTheDocument();
  });

  it("refuses to accept a gift without an email address we can receipt", () => {
    renderForm();

    fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "Ayesha Khan" } });
    clickSubmit();

    expect(
      screen.getByText("Please enter an email address we can send a receipt to."),
    ).toBeInTheDocument();
    expect(screen.queryByText(/Thank you for a willing heart/)).not.toBeInTheDocument();
  });

  it("confirms the chosen amount and fund once the gift is valid", () => {
    renderForm();

    fireEvent.click(screen.getByRole("button", { name: "$5,000" }));
    fireEvent.change(screen.getByLabelText("Choose a fund"), { target: { value: "charity" } });
    fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "Ayesha Khan" } });
    fireEvent.change(screen.getByLabelText("Email for your receipt"), {
      target: { value: "ayesha@example.com" },
    });
    clickSubmit();

    const confirmation = screen.getByText(
      (_content, element) =>
        element?.tagName.toLowerCase() === "p" &&
        element.textContent === "You would be giving $5,000 to the charity.",
    );
    expect(confirmation).toBeInTheDocument();

    expect(
      screen.getByText(
        "This is a demonstration form. No payment is collected and no personal details are sent.",
      ),
    ).toBeInTheDocument();
  });

  it("keeps a monthly gift described as monthly in the summary", () => {
    renderForm();

    fireEvent.click(screen.getByLabelText("Every month"));

    expect(screen.getByText(/Giving \$1,000 each month to general fund/)).toBeInTheDocument();
  });
});
