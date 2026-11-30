import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../src/components/table";
import { Separator } from "../src/components/separator";
import { Skeleton } from "../src/components/skeleton";
import { Progress } from "../src/components/progress";

describe("Table", () => {
  it("renders headers and rows", () => {
    render(
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>GoatUI</TableCell>
            <TableCell>Live</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );
    expect(screen.getByRole("columnheader", { name: "Name" })).toHaveClass("text-muted-foreground");
    expect(screen.getByRole("cell", { name: "GoatUI" })).toBeInTheDocument();
  });
});

describe("Separator", () => {
  it("renders horizontal by default and vertical on request", () => {
    render(
      <>
        <Separator data-testid="h" />
        <Separator orientation="vertical" data-testid="v" />
      </>
    );
    expect(screen.getByTestId("h")).toHaveClass("h-px", "w-full");
    expect(screen.getByTestId("h")).toHaveAttribute("data-orientation", "horizontal");
    expect(screen.getByTestId("v")).toHaveClass("w-px", "h-full");
    expect(screen.getByTestId("v")).toHaveAttribute("data-orientation", "vertical");
  });
});

describe("Skeleton", () => {
  it("renders a pulsing placeholder", () => {
    render(<Skeleton data-testid="sk" className="h-4 w-24" />);
    expect(screen.getByTestId("sk")).toHaveClass("animate-pulse", "bg-muted", "h-4", "w-24");
  });
});

describe("Progress", () => {
  it("reflects the value in the indicator", () => {
    render(<Progress value={40} aria-label="upload" />);
    const root = screen.getByRole("progressbar", { name: "upload" });
    expect(root).toHaveAttribute("aria-valuenow", "40");
    expect(root).toHaveAttribute("data-state", "loading");
    expect(root.firstElementChild).toHaveStyle({ transform: "translateX(-60%)" });
  });

  it("renders an indeterminate state without a value", () => {
    render(<Progress aria-label="busy" />);
    expect(screen.getByRole("progressbar", { name: "busy" })).toHaveAttribute("data-state", "indeterminate");
  });
});
