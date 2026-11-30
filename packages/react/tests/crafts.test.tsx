import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MaterialsListRow } from "../src/components/materials-list-row";
import { ProjectStepCard } from "../src/components/project-step-card";
import { ToolChipRow } from "../src/components/tool-chip-row";
import { ProjectEstimateTile } from "../src/components/project-estimate-tile";
import { PatternSizeScaler } from "../src/components/pattern-size-scaler";
import { SupplyLowStockRow } from "../src/components/supply-low-stock-row";
import { ProjectProgressRail } from "../src/components/project-progress-rail";
import { MeasurementUnitInput } from "../src/components/measurement-unit-input";
import { FinishedGalleryTile } from "../src/components/finished-gallery-tile";
import { TutorialDifficultyBadge } from "../src/components/tutorial-difficulty-badge";
import { SuppliesCartTotalRow } from "../src/components/supplies-cart-total-row";
import { ProjectNotesCard } from "../src/components/project-notes-card";

describe("MaterialsListRow", () => {
  it("have/need toggle", () => {
    const onToggle = vi.fn();
    render(<MaterialsListRow title="Cotton yarn" onToggle={onToggle} />);
    expect(screen.getByText("Need to buy")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("checkbox"));
    expect(onToggle).toHaveBeenCalledWith(true);
  });
});

describe("ProjectStepCard", () => {
  it("photo slot state", () => {
    render(<ProjectStepCard hasPhoto={false} />);
    expect(screen.getByLabelText("No photo yet")).toBeInTheDocument();
  });
});

describe("ToolChipRow", () => {
  it("missing tool marked", () => {
    render(<ToolChipRow />);
    expect(screen.getByText("missing")).toBeInTheDocument();
  });
});

describe("ProjectEstimateTile", () => {
  it("ranges and confidence", () => {
    render(<ProjectEstimateTile />);
    expect(screen.getByText("3-5h")).toBeInTheDocument();
    expect(screen.getByText("$18-26")).toBeInTheDocument();
  });
});

describe("PatternSizeScaler", () => {
  it("rescales the base amount", () => {
    const onChange = vi.fn();
    render(<PatternSizeScaler onChange={onChange} />);
    fireEvent.click(screen.getByRole("radio", { name: "XL" }));
    expect(onChange).toHaveBeenCalledWith("XL");
    expect(screen.getByText("117")).toBeInTheDocument();
  });
});

describe("SupplyLowStockRow", () => {
  it("restock fires", () => {
    const onAddToCart = vi.fn();
    render(<SupplyLowStockRow onAddToCart={onAddToCart} />);
    fireEvent.click(screen.getByRole("button", { name: "Restock" }));
    expect(onAddToCart).toHaveBeenCalled();
  });
});

describe("ProjectProgressRail", () => {
  it("current stage labelled", () => {
    render(<ProjectProgressRail currentStage={1} />);
    expect(screen.getByText("In progress")).toBeInTheDocument();
    expect(screen.getByText("Cutting")).toBeInTheDocument();
  });
});

describe("MeasurementUnitInput", () => {
  it("unit toggle converts", () => {
    const onUnitChange = vi.fn();
    render(<MeasurementUnitInput defaultValue={45} onUnitChange={onUnitChange} />);
    expect(screen.getByText(/= 17.7 in/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "in" }));
    expect(onUnitChange).toHaveBeenCalledWith("in");
  });
});

describe("FinishedGalleryTile", () => {
  it("craft tag and hours", () => {
    render(<FinishedGalleryTile />);
    expect(screen.getByText("Crochet")).toBeInTheDocument();
    expect(screen.getByText("32h")).toBeInTheDocument();
  });
});

describe("TutorialDifficultyBadge", () => {
  it("level and minutes", () => {
    render(<TutorialDifficultyBadge level="advanced" minutes={45} />);
    expect(screen.getByText(/advanced/)).toBeInTheDocument();
  });
});

describe("SuppliesCartTotalRow", () => {
  it("total and checkout", () => {
    const onCheckout = vi.fn();
    render(<SuppliesCartTotalRow subtotal={42.5} shipping={4.99} onCheckout={onCheckout} />);
    expect(screen.getByText("$47.49")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /checkout supplies/i }));
    expect(onCheckout).toHaveBeenCalled();
  });
});

describe("ProjectNotesCard", () => {
  it("notes render", () => {
    render(<ProjectNotesCard notes={["Use the walking foot"]} />);
    expect(screen.getByText("Use the walking foot")).toBeInTheDocument();
  });
});
