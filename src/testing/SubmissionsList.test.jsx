// Mocking Callbacks and Components, part two: a mocked child component.
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import SubmissionsList from "./SubmissionsList.jsx";

// vi.mock replaces the real Submission module for this file only. The
// stand-in renders the bare minimum needed to see what the list handed it.
// These tests are about the list, so they should not break when the way a
// Submission formats its date changes. Vitest lifts vi.mock above the imports.
vi.mock("./Submission.jsx", () => ({
  default: ({ submission }) => <div data-testid="submission">{submission.id}</div>,
}));

const submissions = [
  { id: "a", author: "Ayanda", likes: 2, date: "2026-11-01" },
  { id: "b", author: "Bongani", likes: 9, date: "2026-11-02" },
  { id: "c", author: "Chanel", likes: 5, date: "2026-11-03" },
];
const mine = { id: "me", author: "GT", likes: 0, date: "2026-12-04" };
const shownIds = () => screen.queryAllByTestId("submission").map((el) => el.textContent);

describe("SubmissionsList", () => {
  describe("the user's own submission", () => {
    it("comes first when there is one", () => {
      render(<SubmissionsList submissions={submissions} userSubmission={mine} onFlag={() => {}} />);
      expect(shownIds()[0]).toBe("me");
    });

    it("is absent when there is none", () => {
      render(<SubmissionsList submissions={submissions} onFlag={() => {}} />);
      expect(shownIds()).not.toContain("me");
    });
  });

  describe("the other submissions", () => {
    it("are sorted by likes, most first", () => {
      render(<SubmissionsList submissions={submissions} onFlag={() => {}} />);
      expect(shownIds()).toEqual(["b", "c", "a"]);
    });

    it("sorting does not reorder the array that was passed in", () => {
      render(<SubmissionsList submissions={submissions} onFlag={() => {}} />);
      expect(submissions.map((s) => s.id)).toEqual(["a", "b", "c"]);
    });

    it("are replaced by a message when there are none", () => {
      render(<SubmissionsList submissions={[]} onFlag={() => {}} />);
      expect(shownIds()).toEqual([]);
      expect(screen.getByRole("heading", { name: "No submissions yet, be the first!" })).toBeInTheDocument();
    });
  });

  describe("the link to all submissions", () => {
    it("is shown when a path is given", () => {
      render(<SubmissionsList submissions={[]} allSubmissionsPath="/all" onFlag={() => {}} />);
      expect(screen.getByRole("link", { name: "View full list of solutions" })).toHaveAttribute("href", "/all");
    });

    it("is not shown without a path", () => {
      render(<SubmissionsList submissions={[]} onFlag={() => {}} />);
      expect(screen.queryByRole("link")).not.toBeInTheDocument();
    });
  });
});
