import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../src/components/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../src/components/accordion";

describe("Tabs", () => {
  it("switches the visible panel", async () => {
    render(
      <Tabs defaultValue="a">
        <TabsList>
          <TabsTrigger value="a">Account</TabsTrigger>
          <TabsTrigger value="b">Billing</TabsTrigger>
        </TabsList>
        <TabsContent value="a">Account panel</TabsContent>
        <TabsContent value="b">Billing panel</TabsContent>
      </Tabs>
    );
    expect(screen.getByText("Account panel")).toBeVisible();
    expect(screen.queryByText("Billing panel")).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("tab", { name: "Billing" }));
    expect(screen.getByRole("tab", { name: "Billing" })).toHaveAttribute("data-state", "active");
    expect(screen.getByText("Billing panel")).toBeInTheDocument();
  });
});

describe("Accordion", () => {
  it("opens and closes items", async () => {
    render(
      <Accordion type="single" collapsible>
        <AccordionItem value="one">
          <AccordionTrigger>What is GoatUI?</AccordionTrigger>
          <AccordionContent>A component library.</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    const trigger = screen.getByRole("button", { name: "What is GoatUI?" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("A component library.")).toBeVisible();
    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });
});
