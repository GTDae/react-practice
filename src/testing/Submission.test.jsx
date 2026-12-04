import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Submission from "./Submission.jsx";

const submission = { id: 7, author: "Thabo", likes: 12, date: "2026-12-04" };

describe("Submission", () => {
  it("shows the author, likes and a readable date", () => {
    render(<Submission submission={submission} onFlag={() => {}} />);
    expect(screen.getByRole("heading", { name: "Thabo" })).toBeInTheDocument();
    expect(screen.getByText(/12 likes, submitted/)).toHaveTextContent("December 2026");
  });

  it("passes its id to onFlag", async () => {
    const onFlag = vi.fn();
    const user = userEvent.setup();
    render(<Submission submission={submission} onFlag={onFlag} />);
    await user.click(screen.getByRole("button", { name: "Flag Thabo" }));
    expect(onFlag).toHaveBeenCalledWith(7);
  });
});
