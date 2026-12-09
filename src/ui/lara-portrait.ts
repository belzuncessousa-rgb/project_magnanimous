import { lookOptions, type LaraLook } from './lara';
import { lookId } from './lara-catalog';

const sheets = new Map<string, Promise<HTMLImageElement>>();
function sheet(name: string) {
  let pending = sheets.get(name);
  if (!pending) {
    const image = new Image();
    image.src = 'portraits/lara/layers/' + name + '.png';
    pending = image.decode().then(() => image).catch(error => {
      sheets.delete(name);
      throw error;
    });
    sheets.set(name, pending);
  }
  return pending;
}

// Neck centre in each of the six costume cells, then the top of each row.
// A held object changes the entire arm pose, including sleeves and both hands.
const bodies = {
  body:      { neck: [288, 768, 1248, 288, 768, 1248], top: [20, 531] },
  book:      { neck: [271, 765, 1263, 276, 765, 1263], top: [11, 521] },
  cigarette: { neck: [277, 767, 1260, 280, 770, 1261], top: [17, 526] },
} as const;

function layer(width: number, height: number) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas.getContext('2d')!;
}

// Both portrait sheets share the same eye line. Keep the hair, ears, jaw and
// upper neck together. Only the inner features change with expression.
const centers = [234, 676, 1119, 1562];
function portrait(hair: HTMLImageElement, heads: HTMLImageElement, style: number, pose: number) {
  const head = layer(424, 436);
  const x = centers[style % 4]!;
  const y = style < 4 ? 207 : 651;
  head.translate(212, 205);
  head.save();
  // Follow the ends of the two shoulder-length hairstyles around the collar.
  const bottom = style === 0 || style === 3
    ? 'L211 193 Q158 220 120 207 Q88 197 69 153'
    : 'L211 166 L100 169 L69 153';
  const left = style === 0 || style === 3
    ? 'Q-88 197 -120 207 Q-158 220 -211 193'
    : 'L-100 169 L-211 166';
  head.clip(new Path2D('M-211 -205 H211 ' + bottom + ' L64 151 Q52 170 49 218 H-49 Q-52 170 -64 151 L-69 153 ' + left + ' Z'));
  head.drawImage(hair, -x, -y);
  head.restore();
  head.globalCompositeOperation = 'destination-out';
  const blend = head.createLinearGradient(0, 163, 0, 199);
  blend.addColorStop(0, 'transparent');
  blend.addColorStop(1, '#000');
  head.fillStyle = blend;
  head.fillRect(-69, 160, 138, 72);

  const face = layer(200, 255);
  face.translate(100, 98);
  face.drawImage(heads, -centers[pose % 4]!, pose < 4 ? -207 : -651);
  face.globalCompositeOperation = 'destination-in';
  face.translate(0, 35);
  face.scale(1, 1.29);
  const edge = face.createRadialGradient(0, 0, 87, 0, 0, 98);
  edge.addColorStop(0, '#000');
  edge.addColorStop(1, 'transparent');
  face.fillStyle = edge;
  face.fillRect(-100, -100, 200, 200);
  // Remove the underlying features inside the feathered edge. Even a nearly
  // opaque expression would otherwise pick up pixels from the hairstyle sheet.
  head.beginPath();
  head.ellipse(0, 35, 85, 109, 0, 0, 2 * Math.PI);
  head.fillStyle = '#000';
  head.fill();
  head.globalCompositeOperation = 'source-over';
  head.drawImage(face.canvas, -100, -98);
  return head.canvas;
}

export async function paintLara(canvas: HTMLCanvasElement, look: LaraLook) {
  const variant = look.accessory === 'book' || look.accessory === 'cigarette' ? look.accessory : 'body';
  const glasses = look.accessory === 'tortoiseshell' || look.accessory === 'gold-rim';
  const [body, heads, hair, props] = await Promise.all([
    sheet(variant), sheet('heads'), sheet('hair'), glasses ? sheet('props') : undefined,
  ]);
  const index = (key: keyof LaraLook) => lookOptions[key].findIndex(([id]) => id === look[key]);
  const suit = index('outfit');
  const atlas = bodies[variant];
  const top = atlas.top[suit < 3 ? 0 : 1];
  const neck = atlas.neck[suit]!;
  canvas.width = 880;
  canvas.height = 1100;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(2, 2);
  ctx.imageSmoothingQuality = 'high';
  ctx.translate(220, 134);
  ctx.save();
  ctx.scale(.78, .78);
  const offset = suit === 2 || suit === 5 ? 79 : 68;
  ctx.drawImage(body, neck - 230, top, 460, 475, -230, offset, 460, 475);
  ctx.restore();
  ctx.save();
  ctx.scale(.455, .455);
  ctx.drawImage(portrait(hair, heads, index('hair'), index('demeanor')), -212, -205);
  ctx.restore();
  if (props && look.accessory === 'tortoiseshell') ctx.drawImage(props, 40, 156, 560, 190, -49, -15, 98, 33);
  if (props && look.accessory === 'gold-rim') ctx.drawImage(props, 660, 130, 550, 230, -50, -20, 100, 42);
  canvas.dataset.look = lookId(look);
}
