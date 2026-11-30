"use client";

import * as React from "react";
import {
  WeatherboardPanelsRow, WeatherboardTacksRow, WeatherboardRunsRow, WeatherboardPanesRow, WeatherboardLeafletsRow, WeatherboardRotaRow, WeatherboardPostersRow, WeatherboardRoutesRow, WeatherboardAgesRow, WeatherboardHoursRow, WeatherboardStopsRow, WeatherboardMonthsRow,
} from "@goatui/react";

export const WEATHERBOARD_DEMOS: Record<string, () => React.ReactElement> = {
  "weatherboard-panels-row": () => <WeatherboardPanelsRow posted={5} panels={8} />,
  "weatherboard-tacks-row": () => <WeatherboardTacksRow inuse={14} tacks={20} />,
  "weatherboard-runs-row": () => <WeatherboardRunsRow done={6} runs={9} />,
  "weatherboard-panes-row": () => <WeatherboardPanesRow clear={3} panes={4} />,
  "weatherboard-leaflets-row": () => <WeatherboardLeafletsRow taken={6} leaflets={10} />,
  "weatherboard-rota-row": () => <WeatherboardRotaRow covered={5} days={7} />,
  "weatherboard-posters-row": () => <WeatherboardPostersRow kinds={[{ id: "a", label: "Events", notices: 6 }, { id: "b", label: "Sales", notices: 3 }, { id: "c", label: "Clubs", notices: 3 }]} />,
  "weatherboard-routes-row": () => <WeatherboardRoutesRow routes={[{ id: "a", label: "42", departures: 8 }, { id: "b", label: "7", departures: 5 }, { id: "c", label: "19", departures: 3 }]} />,
  "weatherboard-ages-row": () => <WeatherboardAgesRow bands={[{ id: "a", d: 2, notices: 4 }, { id: "b", d: 7, notices: 3 }, { id: "c", d: 14, notices: 2 }]} />,
  "weatherboard-hours-row": () => <WeatherboardHoursRow hours={[{ id: "a", label: "7:00", departures: 3 }, { id: "b", label: "8:00", departures: 6 }, { id: "c", label: "9:00", departures: 4 }, { id: "d", label: "10:00", departures: 2 }]} />,
  "weatherboard-stops-row": () => <WeatherboardStopsRow stops={[{ id: "a", label: "Mill Lane", departures: 6 }, { id: "b", label: "The Green", departures: 4 }, { id: "c", label: "Hill End", departures: 2 }]} />,
  "weatherboard-months-row": () => <WeatherboardMonthsRow months={[{ id: "a", label: "Apr", events: 2 }, { id: "b", label: "May", events: 5 }, { id: "c", label: "Jun", events: 3 }]} />,
};
