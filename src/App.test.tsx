import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("OpsPilot dashboard", () => {
  it("shows the shipment overview and sample records", async () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: /good morning, tanmay/i })).toBeInTheDocument();
    expect(await screen.findByText("SHP-2048")).toBeInTheDocument();
  });

  it("filters shipments by delivery status", async () => {
    render(<App />);
    await screen.findByText("SHP-2048");
    fireEvent.click(screen.getByRole("button", { name: "Delayed" }));
    expect(screen.getByText("SHP-2046")).toBeInTheDocument();
    expect(screen.queryByText("SHP-2047")).not.toBeInTheDocument();
  });

  it("opens a shipment detail panel", async () => {
    render(<App />);
    fireEvent.click(await screen.findByText("SHP-2048"));
    expect(screen.getByText("Tracking history")).toBeInTheDocument();
    expect(screen.getByText("Memphis, US")).toBeInTheDocument();
  });

  it("adds a shipment from the create form", async () => {
    render(<App />);
    await screen.findByText("SHP-2048");
    fireEvent.click(screen.getByRole("button", { name: /new shipment/i }));
    fireEvent.change(screen.getByPlaceholderText("e.g. Alex Morgan"), { target: { value: "Jamie Lee" } });
    fireEvent.change(screen.getByPlaceholderText("e.g. San Francisco, US"), { target: { value: "Dallas, US" } });
    fireEvent.click(screen.getByRole("button", { name: /create shipment/i }));
    expect(screen.getAllByText("Jamie Lee").length).toBeGreaterThan(0);
  });
});