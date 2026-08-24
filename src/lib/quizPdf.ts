import { jsPDF } from "jspdf";
import { TYPES, TYPE_IMAGES, BEST_MATCH_REASON, EASY_MATCH_REASON, type QuizLang } from "@/data/quizData";
import logoUrl from "@/assets/goofly-logo.jpeg";

const W = 1240; // A4 @ ~150dpi
const H = 1754;
const ORANGE = "#FF751F";
const SKY = "#89DFED";
const INK = "#1A1A1A";
const GRAY = "#5b6470";

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/** Character-based wrapping — works for both CJK and Latin text. */
function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const ch of text) {
    if (ch === "\n") {
      lines.push(line);
      line = "";
      continue;
    }
    if (ctx.measureText(line + ch).width > maxWidth && line) {
      lines.push(line);
      line = ch.trimStart();
    } else {
      line += ch;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

async function renderReportCanvas(typeCode: string, lang: QuizLang): Promise<HTMLCanvasElement> {
  const t = TYPES[typeCode];
  if (!t) throw new Error(`Unknown type: ${typeCode}`);
  const match = TYPES[t.match];
  const easy = TYPES[t.easy];

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  const font = (weight: number, size: number) =>
    `${weight} ${size}px Quicksand, "PingFang HK", "Microsoft JhengHei", "Noto Sans TC", sans-serif`;

  // Background
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);

  // Sky-blue header bar
  ctx.fillStyle = SKY;
  ctx.fillRect(0, 0, W, 150);

  // Logo
  try {
    const logo = await loadImage(logoUrl);
    ctx.save();
    roundRect(ctx, 56, 28, 96, 96, 24);
    ctx.clip();
    ctx.drawImage(logo, 56, 28, 96, 96);
    ctx.restore();
  } catch {
    // logo optional — continue without it
  }

  // Header title
  ctx.fillStyle = INK;
  ctx.font = font(700, 46);
  ctx.textBaseline = "middle";
  ctx.fillText(
    lang === "zh" ? "GooFly 旅遊人格報告" : "GooFly Travel Personality Report",
    180,
    76
  );

  // Kiwee mascot for this personality type (top-right of the type code)
  try {
    const mascotSrc = TYPE_IMAGES[typeCode];
    if (mascotSrc) {
      const mascot = await loadImage(mascotSrc);
      const mSize = 200;
      const mx = W - 300;
      const my = 175;
      // soft sky-blue bubble behind the mascot
      ctx.save();
      ctx.fillStyle = "#EAFBFD";
      ctx.beginPath();
      ctx.arc(mx + mSize / 2, my + mSize / 2, mSize / 2 + 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      // keep the mascot's aspect ratio inside the bubble
      const scale = Math.min(mSize / mascot.width, mSize / mascot.height);
      const dw = mascot.width * scale;
      const dh = mascot.height * scale;
      ctx.drawImage(mascot, mx + (mSize - dw) / 2, my + (mSize - dh) / 2, dw, dh);
    }
  } catch {
    // mascot optional — continue without it
  }

  // Type code
  ctx.textAlign = "center";
  ctx.fillStyle = ORANGE;
  ctx.font = font(700, 150);
  ctx.fillText(typeCode, W / 2, 310);

  // Personality name
  ctx.fillStyle = INK;
  ctx.font = font(700, 60);
  ctx.fillText(lang === "zh" ? t.zh_name : t.en_name, W / 2, 420);

  // Trait chips
  const traits = lang === "zh" ? t.zh_traits : t.en_traits;
  ctx.font = font(600, 32);
  const chipPadX = 34;
  const chipH = 64;
  const chipGap = 24;
  const chipWidths = traits.map((tr) => ctx.measureText(tr).width + chipPadX * 2);
  let chipX = (W - chipWidths.reduce((a, b) => a + b, 0) - chipGap * (traits.length - 1)) / 2;
  traits.forEach((tr, i) => {
    ctx.fillStyle = "#FFF3E9";
    ctx.strokeStyle = ORANGE;
    ctx.lineWidth = 3;
    roundRect(ctx, chipX, 480, chipWidths[i], chipH, 32);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = ORANGE;
    ctx.fillText(tr, chipX + chipWidths[i] / 2, 480 + chipH / 2 + 2);
    chipX += chipWidths[i] + chipGap;
  });

  // Description
  ctx.fillStyle = GRAY;
  ctx.font = font(500, 34);
  ctx.textAlign = "left";
  let y = 640;
  const desc = lang === "zh" ? t.zh_desc : t.en_desc;
  for (const line of wrapText(ctx, desc, W - 240)) {
    ctx.fillText(line, 120, y);
    y += 54;
  }

  // Best match section
  y += 60;
  ctx.fillStyle = SKY;
  roundRect(ctx, 90, y, W - 180, 320, 32);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.font = font(700, 30);
  ctx.fillText(lang === "zh" ? "最佳旅伴" : "Your ideal travel buddy", 140, y + 60);
  ctx.fillStyle = ORANGE;
  ctx.font = font(700, 56);
  ctx.fillText(
    `${t.match} · ${lang === "zh" ? match.zh_name : match.en_name}`,
    140,
    y + 140
  );
  ctx.fillStyle = INK;
  ctx.font = font(500, 30);
  let ry = y + 210;
  for (const line of wrapText(ctx, lang === "zh" ? BEST_MATCH_REASON.zh : BEST_MATCH_REASON.en, W - 300)) {
    ctx.fillText(line, 140, ry);
    ry += 46;
  }

  // Easy match section
  y += 380;
  ctx.fillStyle = "#FFF8F2";
  roundRect(ctx, 90, y, W - 180, 300, 32);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.font = font(700, 30);
  ctx.fillText(lang === "zh" ? "合拍旅伴" : "Easy-going match", 140, y + 60);
  ctx.fillStyle = ORANGE;
  ctx.font = font(700, 48);
  ctx.fillText(
    `${t.easy} · ${lang === "zh" ? easy.zh_name : easy.en_name}`,
    140,
    y + 136
  );
  ctx.fillStyle = INK;
  ctx.font = font(500, 30);
  ry = y + 202;
  for (const line of wrapText(ctx, lang === "zh" ? EASY_MATCH_REASON.zh : EASY_MATCH_REASON.en, W - 300)) {
    ctx.fillText(line, 140, ry);
    ry += 46;
  }

  // Footer
  ctx.textAlign = "center";
  ctx.fillStyle = ORANGE;
  ctx.font = font(700, 40);
  ctx.fillText("goofly.io", W / 2, H - 120);
  ctx.fillStyle = GRAY;
  ctx.font = font(500, 28);
  ctx.fillText(
    lang === "zh" ? "旅行係治療。搵到你嘅 Sidetrack。" : "Travel is therapy. Find your sidetrack.",
    W / 2,
    H - 70
  );

  return canvas;
}

export async function generateQuizPdfBlob(typeCode: string, lang: QuizLang): Promise<Blob> {
  const canvas = await renderReportCanvas(typeCode, lang);
  const pdf = new jsPDF({ unit: "pt", format: "a4", orientation: "portrait" });
  const pageW = pdf.internal.pageSize.getWidth();
  const pageH = pdf.internal.pageSize.getHeight();
  pdf.addImage(canvas.toDataURL("image/jpeg", 0.92), "JPEG", 0, 0, pageW, pageH);
  return pdf.output("blob");
}

export async function downloadQuizPdf(typeCode: string, lang: QuizLang): Promise<void> {
  const blob = await generateQuizPdfBlob(typeCode, lang);
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `goofly-travel-personality-${typeCode}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      resolve(result.split(",")[1] ?? "");
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}
