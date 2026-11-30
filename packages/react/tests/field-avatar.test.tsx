import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Field } from "../src/components/field";
import { Input } from "../src/components/input";
import { Avatar, AvatarFallback, AvatarImage } from "../src/components/avatar";

describe("Field", () => {
  it("links the label to the control and shows a description", () => {
    render(
      <Field label="Email" htmlFor="email" description="We never share it." required>
        <Input id="email" />
      </Field>
    );
    expect(screen.getByLabelText(/Email/)).toBeInTheDocument();
    expect(screen.getByText("We never share it.")).toBeInTheDocument();
  });

  it("replaces the description with the error as an alert", () => {
    render(
      <Field label="Email" htmlFor="email" description="Helper" error="Required field">
        <Input id="email" hasError />
      </Field>
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Required field");
    expect(screen.queryByText("Helper")).not.toBeInTheDocument();
  });
});

describe("Avatar", () => {
  it("renders fallback initials", () => {
    render(
      <Avatar>
        <AvatarImage src="/missing.png" alt="Bandi Maya" />
        <AvatarFallback>BM</AvatarFallback>
      </Avatar>
    );
    expect(screen.getByText("BM")).toHaveClass("bg-muted");
  });
});
