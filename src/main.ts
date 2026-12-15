// Carbon's web components and the chart's hover readout. The text is already
// in the HTML (render.ts).
import "@fontsource/ibm-plex-sans/latin-300.css";
import "@fontsource/ibm-plex-sans/latin-400.css";
import "@fontsource/ibm-plex-sans/latin-600.css";
import "./styles.scss";

// Each import registers one element. Importing the components' index.js
// would pull in every variant and triple the size.
import "@carbon/web-components/es/components/button/button.js";
import "@carbon/web-components/es/components/link/link.js";
import "@carbon/web-components/es/components/skip-to-content/skip-to-content.js";
import "@carbon/web-components/es/components/tag/tag.js";
import "@carbon/web-components/es/components/tile/tile.js";
import "@carbon/web-components/es/components/ui-shell/header.js";
import "@carbon/web-components/es/components/ui-shell/header-name.js";
import "@carbon/web-components/es/components/ui-shell/header-nav.js";
import "@carbon/web-components/es/components/ui-shell/header-nav-item.js";

import type { Language } from "./content.ts";
import { accuracyLoss, bits, labels, layers, plot, signed, x } from "./figures.ts";

const language: Language = document.documentElement.lang.startsWith("zh") ? "zh" : "en";

function setUpChart(area: HTMLElement): void {
  const svg = area.querySelector("svg")!;
  const crosshair = area.querySelector<SVGLineElement>(".crosshair")!;
  const tooltip = area.querySelector<HTMLElement>(".tooltip")!;
  let current = bits.indexOf(4);

  const row = (kind: string, value: string, name: string): HTMLElement => {
    const line = document.createElement("div");
    const key = document.createElement("span");
    key.className = `key key--${kind}`;
    const strong = document.createElement("strong");
    strong.textContent = value;
    line.append(key, strong, name);
    return line;
  };

  const show = (index: number): void => {
    current = index;
    crosshair.setAttribute("x1", String(x(index)));
    crosshair.setAttribute("x2", String(x(index)));
    crosshair.setAttribute("visibility", "visible");
    const heading = document.createElement("div");
    heading.textContent = `${bits[index]} ${labels.bit[language]}`;
    tooltip.replaceChildren(
      heading,
      ...layers.map((l) => row("explanation", signed(l.loss[index]), `${labels.layer[language]} ${l.layer}`)),
      row("accuracy", signed(accuracyLoss[index], 2), labels.accuracy[language]),
    );
    tooltip.hidden = false;
    // Beside the crosshair, on whichever side has room.
    const at = (x(index) / plot.width) * area.clientWidth;
    const left = at > area.clientWidth / 2 ? at - tooltip.offsetWidth - 12 : at + 12;
    tooltip.style.left = `${Math.max(0, left)}px`;
  };
  const hide = (): void => {
    crosshair.setAttribute("visibility", "hidden");
    tooltip.hidden = true;
  };

  const follow = (event: PointerEvent): void => {
    const box = svg.getBoundingClientRect();
    const at = ((event.clientX - box.left) / box.width) * plot.width;
    const distances = bits.map((_, i) => Math.abs(x(i) - at));
    show(distances.indexOf(Math.min(...distances)));
  };
  area.addEventListener("pointermove", follow);
  area.addEventListener("pointerdown", follow);
  area.addEventListener("pointerleave", hide);
  area.addEventListener("focus", () => show(current));
  area.addEventListener("blur", hide);
  area.addEventListener("keydown", (event) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (step) {
      event.preventDefault();
      show(Math.min(bits.length - 1, Math.max(0, current + step)));
    } else if (event.key === "Escape") {
      hide();
    }
  });
}

document.querySelectorAll<HTMLElement>(".plot").forEach(setUpChart);
