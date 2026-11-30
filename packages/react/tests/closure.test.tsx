import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ClosureAffectedRoadsRow, ClosureDiversionRouteRow, ClosureBusRerouteRow, ClosureEmergencyAccessRow, ClosureNoiseWorksHoursRow, ClosureMapZoneRow, ClosureReopeningStatusRow, ClosureSignageLocationRow, ClosureMarshalPointsRow, ClosureSurfaceWorksNoteRow, ClosureCycleRouteRow, ClosurePedestrianRouteRow } from "../src";

describe("closure rows", () => {
  it("ClosureAffectedRoadsRow lists roads", () => {
    render(<ClosureAffectedRoadsRow roads={["High Street", "Mill Road"]} />);
    expect(screen.getByText("Affected roads · 2")).toBeInTheDocument();
    expect(screen.getByText("Mill Road")).toBeInTheDocument();
  });
  it("ClosureDiversionRouteRow shows route", () => {
    render(<ClosureDiversionRouteRow route="Via Station Road" />);
    expect(screen.getByText("Via Station Road")).toBeInTheDocument();
    expect(screen.getByText("Diversion")).toBeInTheDocument();
  });
  it("ClosureBusRerouteRow shows service and road", () => {
    render(<ClosureBusRerouteRow routes={[{ service: "12", via: "Mill Road" }]} />);
    expect(screen.getByText("12")).toBeInTheDocument();
    expect(screen.getByText("via Mill Road")).toBeInTheDocument();
  });
  it("ClosureEmergencyAccessRow says Kept open or Not kept open", () => {
    const { rerender } = render(<ClosureEmergencyAccessRow access="North Gate" maintained />);
    expect(screen.getByText("Kept open")).toBeInTheDocument();
    rerender(<ClosureEmergencyAccessRow access="North Gate" maintained={false} />);
    expect(screen.getByText("Not kept open")).toBeInTheDocument();
  });
  it("ClosureNoiseWorksHoursRow shows hours and days", () => {
    render(<ClosureNoiseWorksHoursRow hours="7 am to 6 pm" days="Mon to Fri" />);
    expect(screen.getByText("7 am to 6 pm")).toBeInTheDocument();
    expect(screen.getByText("Mon to Fri")).toBeInTheDocument();
  });
  it("ClosureMapZoneRow shows zone and area", () => {
    render(<ClosureMapZoneRow zone="Zone B" area="Town centre" />);
    expect(screen.getByText("Zone B")).toBeInTheDocument();
    expect(screen.getByText("Town centre")).toBeInTheDocument();
  });
  it("ClosureReopeningStatusRow says the status", () => {
    const { rerender } = render(<ClosureReopeningStatusRow status="closed" />);
    expect(screen.getByText("Closed")).toBeInTheDocument();
    rerender(<ClosureReopeningStatusRow status="reopening" time="6 pm" />);
    expect(screen.getByText("Reopening")).toBeInTheDocument();
    expect(screen.getByText("6 pm")).toBeInTheDocument();
    rerender(<ClosureReopeningStatusRow status="reopened" />);
    expect(screen.getByText("Reopened")).toBeInTheDocument();
  });
  it("ClosureSignageLocationRow lists locations", () => {
    render(<ClosureSignageLocationRow locations={["Corner of High Street"]} />);
    expect(screen.getByText("Signs placed · 1")).toBeInTheDocument();
  });
  it("ClosureMarshalPointsRow lists points", () => {
    render(<ClosureMarshalPointsRow points={[{ place: "Market Square", time: "9 am" }]} />);
    expect(screen.getByText("Market Square")).toBeInTheDocument();
    expect(screen.getByText("9 am")).toBeInTheDocument();
  });
  it("ClosureSurfaceWorksNoteRow says Planned or Done", () => {
    const { rerender } = render(<ClosureSurfaceWorksNoteRow note="Resurfacing" done={false} />);
    expect(screen.getByText("Planned")).toBeInTheDocument();
    rerender(<ClosureSurfaceWorksNoteRow note="Resurfacing" done />);
    expect(screen.getByText("Done")).toBeInTheDocument();
  });
  it("ClosureCycleRouteRow says Open or Closed", () => {
    const { rerender } = render(<ClosureCycleRouteRow route="Riverside path" open />);
    expect(screen.getByText("Open")).toBeInTheDocument();
    rerender(<ClosureCycleRouteRow route="Riverside path" open={false} />);
    expect(screen.getByText("Closed")).toBeInTheDocument();
  });
  it("ClosurePedestrianRouteRow says Open or Closed", () => {
    const { rerender } = render(<ClosurePedestrianRouteRow route="Park footpath" open={false} />);
    expect(screen.getByText("Closed")).toBeInTheDocument();
    rerender(<ClosurePedestrianRouteRow route="Park footpath" open />);
    expect(screen.getByText("Open")).toBeInTheDocument();
  });
});
