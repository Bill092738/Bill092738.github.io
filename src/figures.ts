// The two research figures, drawn as SVG at build time. main.ts adds the
// first one's crosshair and tooltip.
import type { Language, Text } from "./content.ts";

// Points lost relative to the full-precision model, from
// moe-quant-faithfulness: experiments/results/e4_final_summary.md
// (dose-response) and e2_behavior_olmoe.json (acc_base, in distribution).
export const bits = [8, 6, 5, 4, 3];
export const layers = [
  { layer: 8, loss: [0.0, 1.0, -1.3, 12.0, 13.9] },
  { layer: 9, loss: [0.1, 1.5, -1.4, 11.3, 14.6] },
  { layer: 10, loss: [-0.1, 1.6, -0.3, 9.0, 14.7] },
  { layer: 11, loss: [-0.1, 1.1, -1.6, 11.0, 12.9] },
];
export const accuracyLoss = [0.0, 0.08, 0.17, 0.08, 0.5];

export const labels = {
  title: { en: "The explanation breaks at 4 bits. Accuracy does not.", zh: "解释在 4 比特处断裂，准确率没有。" },
  unit: { en: "Points lost relative to full precision", zh: "相对全精度下降的百分点" },
  explanation: { en: "Explanation faithfulness, one line per layer", zh: "解释忠实度，每层一条线" },
  accuracy: { en: "Task accuracy", zh: "任务准确率" },
  layer: { en: "Layer", zh: "层" },
  bit: { en: "bits", zh: "比特" },
  bitsHeading: { en: "Weight bits", zh: "权重比特数" },
  callout: { en: "9 to 12 points", zh: "9 到 12 个百分点" },
  table: { en: "Show the numbers", zh: "查看数据" },
  note: {
    en: "Faithfulness is interchange-intervention accuracy, averaged over 5 seeds. Accuracy comes from a separate run on 1,200 prompt pairs.",
    zh: "忠实度用交换干预准确率衡量，取 5 个随机种子的平均。准确率来自另一次包含 1,200 对提示词的实验。",
  },
  loopTitle: { en: "The optimization loop", zh: "优化回路" },
  source: { en: "Original video", zh: "原始视频" },
  adjust: { en: "Adjustments", zh: "上传前调整" },
  platform: { en: "Platform encoder", zh: "平台编码器" },
  hidden: { en: "settings unknown", zh: "设置未知" },
  playback: { en: "Playback", zh: "播放画面" },
  score: { en: "Quality score", zh: "质量评分" },
  update: { en: "updates", zh: "更新" },
} satisfies Record<string, Text>;

export const plot = { width: 520, height: 300, left: 36, right: 508, top: 14, bottom: 262 };
const [low, high] = [-3, 16];
export const x = (index: number): number =>
  plot.left + 24 + (index * (plot.right - plot.left - 48)) / (bits.length - 1);
const y = (value: number): number => plot.bottom - ((value - low) / (high - low)) * (plot.bottom - plot.top);
const path = (values: number[]): string =>
  values.map((value, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(value).toFixed(1)}`).join("");
export const signed = (value: number, digits = 1): string => value.toFixed(digits).replace(/^-(0\.?0*)$/, "$1").replace("-", "−");

export function quantizationFigure(language: Language): string {
  const t = (text: Text) => text[language];
  const series = (values: number[], kind: string) =>
    `<path class="line line--${kind}" d="${path(values)}"/>` +
    values.map((v, i) => `<circle class="dot dot--${kind}" cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="4"/>`).join("");
  return `
    <figure class="figure" id="quantization">
      <figcaption>
        <h4>${t(labels.title)}</h4>
        <p>${t(labels.unit)}</p>
      </figcaption>
      <ul class="legend">
        <li><span class="key key--explanation"></span>${t(labels.explanation)}</li>
        <li><span class="key key--accuracy"></span>${t(labels.accuracy)}</li>
      </ul>
      <div class="plot" tabindex="0" role="group" aria-label="${t(labels.title)}">
        <svg viewBox="0 0 ${plot.width} ${plot.height}" aria-hidden="true">
          ${[0, 5, 10, 15]
            .map(
              (v) =>
                `<line class="${v ? "grid" : "grid grid--zero"}" x1="${plot.left}" x2="${plot.right}" y1="${y(v)}" y2="${y(v)}"/>` +
                `<text class="tick" x="${plot.left - 8}" y="${y(v) + 4}" text-anchor="end">${v}</text>`,
            )
            .join("")}
          ${bits.map((b, i) => `<text class="tick" x="${x(i)}" y="${plot.bottom + 24}" text-anchor="middle">${b} ${t(labels.bit)}</text>`).join("")}
          <line class="crosshair" y1="${plot.top}" y2="${plot.bottom}" x1="0" x2="0" visibility="hidden"/>
          ${series(accuracyLoss, "accuracy")}
          ${layers.map((l) => series(l.loss, "explanation")).join("")}
          <text class="callout" x="${x(3) - 14}" y="${y(12) + 4}" text-anchor="end">${t(labels.callout)}</text>
        </svg>
        <div class="tooltip" role="status" hidden></div>
      </div>
      <details>
        <summary>${t(labels.table)}</summary>
        <table>
          <thead><tr><th scope="col">${t(labels.bitsHeading)}</th>${bits.map((b) => `<th scope="col">${b}</th>`).join("")}</tr></thead>
          <tbody>
            ${layers.map((l) => `<tr><th scope="row">${t(labels.layer)} ${l.layer}</th>${l.loss.map((v) => `<td>${signed(v)}</td>`).join("")}</tr>`).join("")}
            <tr><th scope="row">${t(labels.accuracy)}</th>${accuracyLoss.map((v) => `<td>${signed(v, 2)}</td>`).join("")}</tr>
          </tbody>
        </table>
      </details>
      <p class="note">${t(labels.note)}</p>
    </figure>`;
}

export function loopFigure(language: Language): string {
  const t = (text: Text) => text[language];
  const box = (bx: number, by: number, text: string, kind = "", second = "") => `
    <rect class="box ${kind}" x="${bx}" y="${by}" width="180" height="60"/>
    <text class="box-label ${kind}" x="${bx + 90}" y="${by + (second ? 27 : 35)}" text-anchor="middle">${text}</text>
    ${second ? `<text class="box-note ${kind}" x="${bx + 90}" y="${by + 46}" text-anchor="middle">${second}</text>` : ""}`;
  return `
    <figure class="figure">
      <figcaption><h4>${t(labels.loopTitle)}</h4></figcaption>
      <svg class="loop" viewBox="0 0 520 290" role="img" aria-label="${[labels.source, labels.adjust, labels.platform, labels.playback, labels.score, labels.adjust].map(t).join(" → ")}">
        <defs><marker id="arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0 8 4 0 8z"/></marker></defs>
        <path class="flow" d="M190 38H328"/>
        <path class="flow" d="M460 68V220"/>
        <path class="flow" d="M330 252H192"/>
        <path class="flow" d="M100 68V113"/>
        <path class="flow" d="M100 222V177"/>
        <path class="flow flow--update" d="M190 145H380V70"/>
        <text class="box-note" x="285" y="136" text-anchor="middle">${t(labels.update)}</text>
        ${box(10, 8, t(labels.source))}
        ${box(330, 8, t(labels.adjust), "box--accent")}
        ${box(330, 222, t(labels.platform), "box--dark", t(labels.hidden))}
        ${box(10, 222, t(labels.playback))}
        ${box(10, 115, t(labels.score))}
      </svg>
    </figure>`;
}
