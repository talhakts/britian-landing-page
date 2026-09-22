export interface ExploreTheme {
  id: string;
  numeral: string;
  title: string;
  subtitle: string;
  description: string;
  coordinates: string;
  tag: string;
}

export const EXPLORE_THEMES: ExploreTheme[] = [
  {
    id: "forgotten-towns",
    numeral: "01",
    title: "Forgotten Towns",
    subtitle: "When the industry left",
    description:
      "Places that once powered an empire — textile centres, coalfield settlements, and canal basins — and the reality of how their communities adapt today.",
    coordinates: "53°38'N 1°28'W",
    tag: "Post-Industrial Landscapes",
  },
  {
    id: "coastal-britain",
    numeral: "02",
    title: "Coastal Britain",
    subtitle: "Beyond the Victorian postcards",
    description:
      "Faded promenades, collapsing cliffs, and forgotten seaside towns along the North Sea and Irish Channel where Britain's borders are constantly shifting.",
    coordinates: "54°17'N 0°24'W",
    tag: "Maritime & Coastal",
  },
  {
    id: "hidden-history",
    numeral: "03",
    title: "Hidden History",
    subtitle: "Secrets in plain sight",
    description:
      "The extraordinary historical occurrences concealed behind mundane residential terraces, abandoned railways, and brick walls most people walk past every day.",
    coordinates: "51°30'N 0°07'W",
    tag: "Archival Mysteries",
  },
  {
    id: "housing-places",
    numeral: "04",
    title: "Housing & Places",
    subtitle: "Where numbers tell a human story",
    description:
      "Dissecting Britain's starkest regional property divides — from £30k northern terraces to hollowed-out coastal second-home enclaves.",
    coordinates: "54°41'N 1°33'W",
    tag: "Economic Realities",
  },
  {
    id: "northern-britain",
    numeral: "05",
    title: "Northern Britain",
    subtitle: "The valleys, mills and moors",
    description:
      "Deep field exploration through Lancashire, Yorkshire, Durham, and Cumbria, documenting the unmistakable grit, architecture, and enduring identity of the North.",
    coordinates: "53°45'N 2°24'W",
    tag: "Northern Geography",
  },
  {
    id: "strange-stories",
    numeral: "06",
    title: "Strange Stories",
    subtitle: "The curiosities of the Isles",
    description:
      "Architectural oddities, eccentric local legends, bizarre municipal decisions, and historical anomalies that defy standard tourist guidebooks.",
    coordinates: "52°16'N 1°37'E",
    tag: "Curiosities & Oddities",
  },
];
