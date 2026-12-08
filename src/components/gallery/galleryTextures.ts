import * as THREE from "three";
import { ArtworkData } from "./galleryData";

const textureCache = new Map<string, THREE.CanvasTexture>();

/**
 * Draws each of the 32 technology logos in its 100% authentic original brand colors
 * centered around (cx, cy) with zero color alteration.
 */
function drawAuthenticTechLogo(
  ctx: CanvasRenderingContext2D,
  id: string,
  cx: number,
  cy: number
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(3.6, 3.6);
  ctx.translate(-32, -32);

  switch (id) {
    case "react":
    case "react-native": {
      const color = "#61DAFB";
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(32, 32, 5.2, 0, Math.PI * 2);
      ctx.fill();
      [0, Math.PI / 3, (2 * Math.PI) / 3].forEach((rot) => {
        ctx.save();
        ctx.translate(32, 32);
        ctx.rotate(rot);
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.ellipse(0, 0, 24, 9.2, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });
      break;
    }
    case "android": {
      ctx.strokeStyle = "#A4C639";
      ctx.fillStyle = "#A4C639";
      ctx.lineWidth = 2.6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(21, 15);
      ctx.lineTo(17, 9);
      ctx.moveTo(43, 15);
      ctx.lineTo(47, 9);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(32, 27, 16, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(25, 21, 1.9, 0, Math.PI * 2);
      ctx.arc(39, 21, 1.9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#A4C639";
      ctx.beginPath();
      ctx.roundRect(16, 29, 32, 19, 3);
      ctx.roundRect(9, 29, 5, 14, 2.5);
      ctx.roundRect(50, 29, 5, 14, 2.5);
      ctx.roundRect(22, 48, 6, 8, 3);
      ctx.roundRect(36, 48, 6, 8, 3);
      ctx.fill();
      break;
    }
    case "solidity": {
      const poly = (pts: [number, number][], fill: string) => {
        ctx.fillStyle = fill;
        ctx.beginPath();
        pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
        ctx.closePath();
        ctx.fill();
      };
      poly([[38, 8], [28, 25], [18, 25], [28, 8]], "#4D4D4D");
      poly([[28, 25], [38, 8], [48, 25]], "#757575");
      poly([[18, 25], [28, 42], [38, 25]], "#2B2B2B");
      poly([[26, 56], [36, 39], [46, 39], [36, 56]], "#636363");
      poly([[36, 39], [26, 56], [16, 39]], "#383838");
      break;
    }
    case "nodejs": {
      ctx.strokeStyle = "#68A063";
      ctx.lineWidth = 4;
      ctx.beginPath();
      [
        [32, 7],
        [53, 19],
        [53, 45],
        [32, 57],
        [11, 45],
        [11, 19],
      ].forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
      ctx.closePath();
      ctx.stroke();
      ctx.fillStyle = "#68A063";
      ctx.font = "800 19px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("JS", 32, 33);
      break;
    }
    case "vuejs": {
      const tri = (pts: [number, number][], fill: string) => {
        ctx.fillStyle = fill;
        ctx.beginPath();
        pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
        ctx.closePath();
        ctx.fill();
      };
      tri([[8, 13], [22, 13], [32, 30], [42, 13], [56, 13], [32, 54]], "#42B883");
      tri([[18, 13], [26.5, 13], [32, 22.5], [37.5, 13], [46, 13], [32, 37]], "#35495E");
      break;
    }
    case "angular": {
      ctx.fillStyle = "#DD0031";
      ctx.beginPath();
      [[32, 7], [54, 15], [50.5, 44.5], [32, 56], [13.5, 44.5], [10, 15]].forEach(
        ([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y))
      );
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#C3002F";
      ctx.beginPath();
      [[32, 7], [54, 15], [50.5, 44.5], [32, 56]].forEach(([x, y], i) =>
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
      );
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "900 29px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("A", 32, 33);
      break;
    }
    case "html5": {
      ctx.fillStyle = "#E34F26";
      ctx.beginPath();
      [[12, 9], [52, 9], [48.5, 48.5], [32, 55], [15.5, 48.5]].forEach(([x, y], i) =>
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
      );
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#EF652A";
      ctx.beginPath();
      [[32, 13], [48, 13], [45, 45.5], [32, 50.5]].forEach(([x, y], i) =>
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
      );
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "900 28px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("5", 32, 33);
      break;
    }
    case "python": {
      ctx.fillStyle = "#3776AB";
      ctx.beginPath();
      ctx.roundRect(21, 10, 20, 18, 7);
      ctx.roundRect(12, 20, 24, 18, 7);
      ctx.fill();
      ctx.fillStyle = "#FFD43B";
      ctx.beginPath();
      ctx.roundRect(23, 36, 20, 18, 7);
      ctx.roundRect(28, 26, 24, 18, 7);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(26, 15, 1.8, 0, Math.PI * 2);
      ctx.arc(38, 49, 1.8, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case "kotlin": {
      const grad = ctx.createLinearGradient(11, 53, 53, 11);
      grad.addColorStop(0, "#0095D5");
      grad.addColorStop(0.5, "#7F52FF");
      grad.addColorStop(1, "#F88909");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(11, 11);
      ctx.lineTo(53, 11);
      ctx.lineTo(32, 32);
      ctx.lineTo(53, 53);
      ctx.lineTo(11, 53);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case "swift": {
      ctx.fillStyle = "#F05138";
      ctx.beginPath();
      ctx.moveTo(51, 44);
      ctx.bezierCurveTo(54, 34, 49, 22, 41, 15);
      ctx.bezierCurveTo(45, 23, 45, 30, 43, 34);
      ctx.bezierCurveTo(36, 28, 28, 20, 22, 13);
      ctx.bezierCurveTo(25, 21, 30, 27, 35, 32);
      ctx.bezierCurveTo(27, 27, 20, 21, 14, 15);
      ctx.bezierCurveTo(19, 24, 26, 32, 33, 37);
      ctx.bezierCurveTo(25, 38, 18, 35, 11, 29);
      ctx.bezierCurveTo(16, 40, 27, 48, 39, 47);
      ctx.bezierCurveTo(45, 47, 50, 48, 53, 50);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case "expo": {
      ctx.fillStyle = "#141414";
      ctx.beginPath();
      ctx.moveTo(13, 49);
      ctx.lineTo(28, 14);
      ctx.lineTo(35, 14);
      ctx.lineTo(46, 48);
      ctx.lineTo(38, 48);
      ctx.lineTo(31, 26);
      ctx.lineTo(21, 49);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.arc(47, 32, 4.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case "mongodb": {
      ctx.fillStyle = "#47A248";
      ctx.beginPath();
      ctx.moveTo(32, 7);
      ctx.bezierCurveTo(45, 20, 46, 42, 32, 54);
      ctx.bezierCurveTo(18, 42, 19, 20, 32, 7);
      ctx.fill();
      ctx.strokeStyle = "#A5D6A7";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(32, 20);
      ctx.lineTo(32, 57);
      ctx.stroke();
      break;
    }
    case "npm": {
      ctx.fillStyle = "#CB3837";
      ctx.fillRect(6, 21, 52, 22);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "900 17px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("npm", 32, 32);
      break;
    }
    case "aws": {
      ctx.fillStyle = "#232F3E";
      ctx.font = "800 21px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("aws", 32, 29);
      ctx.strokeStyle = "#FF9900";
      ctx.lineWidth = 3.2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(14, 39);
      ctx.quadraticCurveTo(32, 48, 50, 39);
      ctx.moveTo(45, 37.5);
      ctx.lineTo(50.5, 39);
      ctx.lineTo(48, 44);
      ctx.stroke();
      break;
    }
    case "lambda": {
      ctx.strokeStyle = "#FF9900";
      ctx.lineWidth = 3.8;
      ctx.beginPath();
      ctx.arc(32, 32, 22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#FF9900";
      ctx.font = "800 30px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("λ", 32, 33);
      break;
    }
    case "postgresql": {
      ctx.fillStyle = "#336791";
      ctx.beginPath();
      ctx.arc(32, 29, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(26, 32, 10, 19);
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(25, 26, 2.2, 0, Math.PI * 2);
      ctx.arc(39, 26, 2.2, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }
    case "supabase": {
      ctx.fillStyle = "#3ECF8E";
      ctx.beginPath();
      ctx.moveTo(35, 8);
      ctx.lineTo(15, 36);
      ctx.lineTo(32, 36);
      ctx.lineTo(29, 56);
      ctx.lineTo(49, 28);
      ctx.lineTo(32, 28);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case "kubernetes": {
      ctx.fillStyle = "#326CE5";
      ctx.beginPath();
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2 - Math.PI / 2;
        const x = 32 + Math.cos(a) * 24;
        const y = 32 + Math.sin(a) * 24;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(32, 32, 9, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2 - Math.PI / 2;
        ctx.beginPath();
        ctx.moveTo(32 + Math.cos(a) * 4, 32 + Math.sin(a) * 4);
        ctx.lineTo(32 + Math.cos(a) * 16, 32 + Math.sin(a) * 16);
        ctx.stroke();
      }
      break;
    }
    case "mysql": {
      ctx.strokeStyle = "#00758F";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(22, 32);
      ctx.quadraticCurveTo(32, 12, 46, 27);
      ctx.quadraticCurveTo(38, 28, 35, 35);
      ctx.stroke();
      ctx.fillStyle = "#00758F";
      ctx.font = "800 13px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("My", 23, 47);
      ctx.fillStyle = "#F29111";
      ctx.fillText("SQL", 41, 47);
      break;
    }
    case "terraform": {
      const block = (pts: [number, number][], fill: string) => {
        ctx.fillStyle = fill;
        ctx.beginPath();
        pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
        ctx.closePath();
        ctx.fill();
      };
      block([[12, 13], [26, 21], [26, 37], [12, 29]], "#7B42BC");
      block([[28, 22], [42, 30], [42, 46], [28, 38]], "#7B42BC");
      block([[28, 40], [42, 48], [42, 57], [28, 49]], "#5C4EE5");
      block([[44, 30], [56, 23], [56, 39], [44, 46]], "#5C4EE5");
      break;
    }
    case "dynamodb": {
      ctx.fillStyle = "#B5382B";
      ctx.fillRect(13, 16, 11, 32);
      ctx.fillStyle = "#E25444";
      ctx.fillRect(26, 12, 12, 40);
      ctx.fillStyle = "#C94133";
      ctx.fillRect(40, 16, 11, 32);
      break;
    }
    case "substrate": {
      const grad = ctx.createLinearGradient(10, 10, 54, 54);
      grad.addColorStop(0, "#9B51E0");
      grad.addColorStop(1, "#F2994A");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 4.5;
      ctx.lineCap = "round";
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(32 + Math.cos(a) * 8, 32 + Math.sin(a) * 8);
        ctx.lineTo(32 + Math.cos(a) * 22, 32 + Math.sin(a) * 22);
        ctx.stroke();
      }
      break;
    }
    case "polygon": {
      ctx.strokeStyle = "#8247E5";
      ctx.lineWidth = 4.5;
      const hex = (ox: number, oy: number, r: number) => {
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
          const x = ox + Math.cos(a) * r;
          const y = oy + Math.sin(a) * r;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
      };
      hex(23, 28, 10);
      hex(41, 36, 10);
      break;
    }
    case "arbitrum": {
      ctx.fillStyle = "#213147";
      ctx.strokeStyle = "#96BEDC";
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      [[32, 7], [53, 19], [53, 45], [32, 57], [11, 45], [11, 19]].forEach(
        ([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y))
      );
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(22, 45);
      ctx.lineTo(32, 19);
      ctx.stroke();
      ctx.strokeStyle = "#28A0F0";
      ctx.beginPath();
      ctx.moveTo(31, 45);
      ctx.lineTo(38, 27);
      ctx.lineTo(44, 45);
      ctx.stroke();
      break;
    }
    case "solana": {
      const grad = ctx.createLinearGradient(10, 52, 54, 12);
      grad.addColorStop(0, "#9945FF");
      grad.addColorStop(1, "#14F195");
      ctx.fillStyle = grad;
      [16, 28.5, 41].forEach((y, idx) => {
        ctx.beginPath();
        if (idx === 1) {
          ctx.moveTo(11, y);
          ctx.lineTo(46, y);
          ctx.lineTo(53, y + 7);
          ctx.lineTo(18, y + 7);
        } else {
          ctx.moveTo(18, y);
          ctx.lineTo(53, y);
          ctx.lineTo(46, y + 7);
          ctx.lineTo(11, y + 7);
        }
        ctx.closePath();
        ctx.fill();
      });
      break;
    }
    case "tron": {
      ctx.strokeStyle = "#EB0029";
      ctx.lineWidth = 3.2;
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(12, 13);
      ctx.lineTo(52, 22);
      ctx.lineTo(28, 54);
      ctx.closePath();
      ctx.moveTo(12, 13);
      ctx.lineTo(35, 28);
      ctx.lineTo(28, 54);
      ctx.moveTo(35, 28);
      ctx.lineTo(52, 22);
      ctx.stroke();
      break;
    }
    case "avalanche": {
      ctx.fillStyle = "#E84142";
      ctx.beginPath();
      ctx.arc(32, 32, 23, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.moveTo(29, 17);
      ctx.lineTo(17, 42);
      ctx.lineTo(25, 42);
      ctx.lineTo(33, 25);
      ctx.closePath();
      ctx.moveTo(39, 30);
      ctx.lineTo(33, 42);
      ctx.lineTo(46, 42);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case "ethereum": {
      const tri = (pts: [number, number][], fill: string) => {
        ctx.fillStyle = fill;
        ctx.beginPath();
        pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
        ctx.closePath();
        ctx.fill();
      };
      tri([[32, 7], [17, 32], [32, 40]], "#8C8C8C");
      tri([[32, 7], [47, 32], [32, 40]], "#343434");
      tri([[32, 43], [17, 35], [32, 57]], "#8C8C8C");
      tri([[32, 43], [47, 35], [32, 57]], "#3C3C3B");
      break;
    }
    case "chainlink": {
      ctx.strokeStyle = "#2A2A2A";
      ctx.lineWidth = 1.6;
      const pts: [number, number][] = [];
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
        pts.push([32 + Math.cos(a) * 21, 32 + Math.sin(a) * 21]);
      }
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          ctx.beginPath();
          ctx.moveTo(pts[i][0], pts[i][1]);
          ctx.lineTo(pts[j][0], pts[j][1]);
          ctx.stroke();
        }
      }
      break;
    }
    case "eos": {
      ctx.strokeStyle = "#111111";
      ctx.lineWidth = 2.8;
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(32, 8);
      ctx.lineTo(19, 26);
      ctx.lineTo(14, 45);
      ctx.lineTo(32, 56);
      ctx.lineTo(50, 45);
      ctx.lineTo(45, 26);
      ctx.closePath();
      ctx.moveTo(32, 8);
      ctx.lineTo(32, 56);
      ctx.moveTo(19, 26);
      ctx.lineTo(32, 56);
      ctx.lineTo(45, 26);
      ctx.stroke();
      break;
    }
    case "bnb": {
      ctx.fillStyle = "#F3BA2F";
      const diamond = (x: number, y: number, r: number) => {
        ctx.beginPath();
        ctx.moveTo(x, y - r);
        ctx.lineTo(x + r, y);
        ctx.lineTo(x, y + r);
        ctx.lineTo(x - r, y);
        ctx.closePath();
        ctx.fill();
      };
      diamond(32, 18, 8.5);
      diamond(18, 32, 8.5);
      diamond(46, 32, 8.5);
      diamond(32, 46, 8.5);
      diamond(32, 32, 6);
      break;
    }
  }

  ctx.restore();
}

function paintMuseumFrameBase(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  artwork: ArtworkData
) {
  // Pure crisp white museum canvas so original logo colors remain 100% untouched
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, w, h);

  // Clean green & white museum mat border
  ctx.strokeStyle = "#B2D234";
  ctx.lineWidth = 5;
  ctx.strokeRect(28, 28, w - 56, h - 56);

  ctx.strokeStyle = "rgba(110, 145, 24, 0.25)";
  ctx.lineWidth = 2;
  ctx.strokeRect(42, 42, w - 84, h - 84);

  // Subtle green museum tag pill at top
  ctx.fillStyle = "#F3F8E6";
  ctx.beginPath();
  ctx.roundRect(w / 2 - 170, 62, 340, 42, 21);
  ctx.fill();
  ctx.strokeStyle = "#B2D234";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#2E480B";
  ctx.font = "700 18px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(artwork.artist, w / 2, 83);

  // Bottom placard title & subtitle
  ctx.fillStyle = "#142008";
  ctx.font = "800 44px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(artwork.title, w / 2, h - 132);

  ctx.fillStyle = "#4B6917";
  ctx.font = "600 22px sans-serif";
  ctx.fillText(artwork.medium, w / 2, h - 84);
}

/**
 * Generates or updates a museum-grade CanvasTexture on pure white (#FFFFFF) with
 * Bounty Green (#B2D234) trim, preserving 100% authentic original logo colors.
 */
export function getProceduralArtworkTexture(artwork: ArtworkData): THREE.CanvasTexture {
  const cached = textureCache.get(artwork.id);
  if (cached) return cached;

  const canvas = document.createElement("canvas");
  canvas.width = 800;
  canvas.height = 920;
  const ctx = canvas.getContext("2d")!;

  paintMuseumFrameBase(ctx, 800, 920, artwork);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  if (artwork.logoSrc) {
    // Load the exact client/brand PNG image untouched onto the white museum mat
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      paintMuseumFrameBase(ctx, 800, 920, artwork);
      const maxW = 610;
      const maxH = 440;
      const scale = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      const dx = (800 - dw) / 2;
      const dy = 155 + (maxH - dh) / 2;
      ctx.drawImage(img, dx, dy, dw, dh);
      texture.needsUpdate = true;
    };
    img.src = artwork.logoSrc;
  } else {
    drawAuthenticTechLogo(ctx, artwork.id, 400, 385);
  }

  textureCache.set(artwork.id, texture);
  return texture;
}
