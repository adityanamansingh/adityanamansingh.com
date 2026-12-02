// Stack tile data (StackTile in components/Showcase.tsx): tech-stack logos grouped by area, most relevant first.
// Only tools already listed in `skillGroups` (data/profile.ts). Icons from simple-icons (CC0);
// brands it does not ship (AWS, C#) render as a short text badge.
import {
  siPhp, siJavascript, siTypescript, siPython, siC, siCplusplus, siOpenjdk, siHtml5, siCss, siSass,
  siLaravel, siCodeigniter, siNodedotjs, siExpress, siFilament, siStripe, siKeycloak,
  siVuedotjs, siNextdotjs, siAngular, siJquery, siBootstrap, siStorybook, siChromatic,
  siGooglegemini, siGooglecloud, siStreamlit, siPandas, siNumpy,
  siMysql, siPostgresql, siMongodb, siRedis, siGooglebigquery, siApachehadoop, siApachehive, siApachespark,
  siDocker, siLinux, siUbuntu, siCentos, siArgo, siGit, siJira, siFigma,
  siGoogleanalytics, siGooglesearchconsole, siGoogleads,
} from "simple-icons";

export type StackItem = { title: string; hex: string; path?: string; text?: string };

const icon = (i: { title: string; hex: string; path: string }, title = i.title): StackItem => ({ title, hex: i.hex, path: i.path });

export const stackGroups: { group: string; items: StackItem[] }[] = [
  { group: "Backend", items: [icon(siPhp), icon(siLaravel), icon(siCodeigniter), icon(siFilament), icon(siNodedotjs), icon(siExpress, "Express.js"), icon(siStripe), icon(siKeycloak)] },
  { group: "Frontend", items: [icon(siVuedotjs, "Vue 3"), icon(siTypescript), icon(siStorybook), icon(siChromatic), icon(siSass, "SCSS"), icon(siAngular), icon(siJavascript), icon(siNextdotjs), icon(siCss, "CSS3"), icon(siJquery), icon(siHtml5), icon(siBootstrap)] },
  { group: "Databases", items: [icon(siMysql), icon(siPostgresql), icon(siRedis), icon(siMongodb)] },
  { group: "Cloud & DevOps", items: [icon(siDocker), { title: "AWS", hex: "FF9900", text: "AWS" }, icon(siArgo, "Argo CD"), icon(siGit), icon(siLinux), icon(siJira), icon(siUbuntu), icon(siCentos)] },
  { group: "AI & data", items: [icon(siGooglegemini, "Gemini"), icon(siPython), icon(siGooglecloud, "GCP"), icon(siStreamlit), icon(siPandas, "Pandas"), icon(siGooglebigquery, "BigQuery"), icon(siNumpy), icon(siApachespark, "Apache Spark"), icon(siApachehadoop, "Hadoop"), icon(siApachehive, "Hive")] },
  { group: "Languages", items: [icon(siC), icon(siCplusplus, "C++"), { title: "C#", hex: "68217A", text: "C#" }, icon(siOpenjdk, "Java")] },
  { group: "SEO & design", items: [icon(siGoogleanalytics, "Google Analytics"), icon(siGooglesearchconsole, "Search Console"), icon(siGoogleads, "Google Ads"), icon(siFigma)] },
];

export const stack: StackItem[] = stackGroups.flatMap((g) => g.items);

