import photos from "./photos.json";
import day1 from "../content/journals/day-01.md?raw";
import day2 from "../content/journals/day-02.md?raw";
import day3 from "../content/journals/day-03.md?raw";

export type Photo = keyof typeof photos;
const prompts = new Set([
  "Describe the start of the day.",
  "Describe your actual experience, observations and lessons or memorable moments.",
  "Add relevant travel, accommodation or other experiences if applicable; remove this section if unnecessary.",
  "Explain what you learned and what stood out to you.",
  "Introduce yourself as an IT student and explain the purpose of the ADV103 educational tour in Cebu. Describe your expectations before the trip.",
  "Write your overall reflection: what you learned across the three days, how the experience connects to your IT studies, and what you will carry forward.",
]);

export function clean(text: string) {
  return text
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/^(?:# |Date: ).*$/gm, "")
    .replace(/^\[([^\[\]]+)\][ \t]*$/gm, (_, draft: string) =>
      prompts.has(draft.trim()) ? "" : draft.trim(),
    )
    .trim();
}
function chapter(
  raw: string,
  cover: Photo,
  stops: string,
  groups: Record<string, Photo[]>,
) {
  const [header, ...sections] = raw.split(/^## /m);
  // Keep the flight photo when the optional travel section is omitted.
  if (groups.Other && !sections.some((s) => s.startsWith("Other moments"))) {
    const reflection = sections.findIndex((s) =>
      s.startsWith("Daily reflection"),
    );
    sections.splice(
      reflection < 0 ? sections.length : reflection,
      0,
      "Other moments",
    );
  }
  const title = header.split("\n")[0].replace(/^# .*?— /, "");
  const date = new Date(header.match(/Date: (\S+)/)![1] + "T12:00:00");
  return {
    title,
    cover,
    stops,
    date: date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    }),
    sections: sections.map((section) => {
      const [heading, ...lines] = section.split("\n");
      return {
        heading,
        body: clean(lines.join("\n")),
        images: groups[heading.trim().split(" ")[0]] || [],
      };
    }),
  };
}
export const days = [
  chapter(
    day1,
    "basilica4",
    "Mata Technologies · Mariosoft Solutions · Basilica Minore del Santo Niño de Cebu",
    {
      Opening: ["firstDayFlight2", "firstDayFlight"],
      Mata: ["mata1"],
      Mariosoft: ["marioSoft1", "marioSoft2"],
      Basilica: ["basilica1", "basilica2", "basilica3"],
    },
  ),
  chapter(day2, "anjoWorld1", "Cubeworks · Sansan · Anjo World Theme Park", {
    Cubeworks: ["cubeWorks1", "cubeworks2"],
    Sansan: ["sansan1", "sansan2"],
  }),
  chapter(day3, "pagasa1", "RIVAN IT Cebu · PAGASA Visayas Planetarium", {
    RIVAN: ["rivan1", "rivan2"],
    PAGASA: ["pagasa2", "pagasa3"],
    Other: ["otwHome"],
  }),
];
