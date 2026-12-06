/* The operation drawings from the first version of Obin (the timeline), copied as they were.
   Only the playhead is gone: each one loops on its own here. */
(function () {
  var GOLD = "#8E6A26",
    BLUE = "#33407A",
    FAINT = "#D3CCBA",
    STOP = "#9A462A",
    INK = "#191811",
    OK = "#3D6647";
  window.obinOps = function (ctx, W, H, a, op) {
    ctx.clearRect(0, 0, W, H);
    const P = (x, y, r, c, al) => {
      ctx.globalAlpha = al == null ? 1 : al;
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 7);
      ctx.fill();
      ctx.globalAlpha = 1;
    };
    const L = (x1, y1, x2, y2, c, w, al) => {
      ctx.globalAlpha = al == null ? 1 : al;
      ctx.strokeStyle = c;
      ctx.lineWidth = w || 1;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    };
    const R = (x, y, w, h, c, al) => {
      ctx.globalAlpha = al == null ? 1 : al;
      ctx.fillStyle = c;
      ctx.fillRect(x, y, w, h);
      ctx.globalAlpha = 1;
    };
    const TX = (t, x, y, c, s, al) => {
      ctx.globalAlpha = al == null ? 1 : al;
      ctx.fillStyle = c === FAINT ? "#8B8473" : c;
      ctx.font = (s || 10) + "px ui-monospace,Menlo,monospace";
      ctx.textAlign = "center";
      ctx.fillText(t, x, y);
      ctx.globalAlpha = 1;
    };
    switch (op) {
      /* PLAN: a document skeleton assembling section by section */
      case "plan": {
        const k = (a * 0.5) % 1.6;
        for (let i = 0; i < 6; i++) {
          const y = H * 0.16 + i * 13,
            born = k > i * 0.2,
            e = Math.min(1, Math.max(0, (k - i * 0.2) * 4));
          R(W * 0.22, y, W * 0.14 * e, 3, born ? GOLD : FAINT, born ? 0.9 : 0.2);
          R(W * 0.38, y + 0.5, W * 0.4 * e, 2, born ? INK : FAINT, born ? 0.35 : 0.12);
        }
        L(W * 0.18, H * 0.12, W * 0.18, H * 0.86, FAINT, 1, 0.5);
        break;
      }

      /* ANSWER: three challenges, two of which the record settles by itself */
      case "answer": {
        const k = (a * 0.45) % 2.2;
        P(W * 0.16, H * 0.5, 5, INK);
        TX("partner", W * 0.16, H * 0.24, FAINT, 9);
        P(W * 0.84, H * 0.5, 5, FAINT, 0.7);
        TX("you", W * 0.84, H * 0.24, FAINT, 9);
        ctx.setLineDash([3, 5]);
        L(W * 0.16, H * 0.5, W * 0.84, H * 0.5, FAINT, 1, 0.35);
        ctx.setLineDash([]);
        R(W * 0.44, H * 0.34, W * 0.12, H * 0.32, "#F5F9F5", 0.9);
        ctx.strokeStyle = OK;
        ctx.globalAlpha = 0.5;
        ctx.strokeRect(W * 0.44, H * 0.34, W * 0.12, H * 0.32);
        ctx.globalAlpha = 1;
        TX("record", W * 0.5, H * 0.24, OK, 9);
        [0, 1, 2].forEach((i) => {
          const ph = Math.min(1, Math.max(0, (k - i * 0.3) * 1.6));
          if (ph <= 0) return;
          if (i < 2) {
            const x = W * 0.16 + W * 0.34 * Math.min(1, ph * 2);
            P(x, H * 0.42 + i * 16, 3, ph > 0.5 ? OK : BLUE);
            if (ph > 0.55) {
              const bx = W * 0.5 - W * 0.34 * Math.min(1, (ph - 0.55) * 3);
              P(bx, H * 0.42 + i * 16, 3, OK);
            }
          } else {
            const x = W * 0.16 + W * 0.68 * ph;
            P(x, H * 0.66, 3.4, STOP);
          }
        });
        if (k > 1.4) TX("2 answered by the record · 1 is yours", W * 0.5, H * 0.92, INK, 9);
        break;
      }

      /* RECALL: forty prior runs, three of which are relevant to this one */
      case "recall": {
        const k = (a * 0.5) % 2;
        for (let i = 0; i < 40; i++) {
          const x = W * 0.1 + (i % 20) * ((W * 0.8) / 19),
            y = H * 0.32 + Math.floor(i / 20) * 16;
          const hot = [7, 19, 33].includes(i),
            on = k > 0.6 && hot;
          P(x, y, on ? 3.4 : 1.8, on ? BLUE : FAINT, on ? 1 : 0.3);
          if (on) {
            ctx.strokeStyle = BLUE;
            ctx.globalAlpha = 0.3;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(W * 0.5, H * 0.74);
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
        if (k > 0.6) P(W * 0.5, H * 0.74, 4, BLUE);
        TX(k > 0.6 ? "3 of 40 are relevant" : "40 prior deals", W * 0.5, H * 0.92, k > 0.6 ? BLUE : FAINT, 9);
        break;
      }

      /* READ: a page with a band moving down it, values lifting out to the right */
      case "read": {
        const p = (a * 0.22) % 1,
          by = H * 0.14 + p * H * 0.68;
        for (let i = 0; i < 11; i++) {
          const y = H * 0.14 + i * 6.6,
            near = Math.abs(y - by) < 7;
          R(W * 0.14, y, W * 0.34 * (0.55 + ((i * 31) % 40) / 100), 2.5, near ? GOLD : FAINT, near ? 1 : 0.45);
        }
        R(W * 0.12, by - 1, W * 0.42, 2, GOLD, 0.85);
        P(W * 0.12, by, 2.6, GOLD);
        P(W * 0.54, by, 2.6, GOLD);
        const lifted = Math.floor(p * 3);
        for (let i = 0; i < 3; i++) {
          if (i >= lifted) continue;
          const yy = H * 0.28 + i * 20,
            o = Math.min(1, (p * 3 - i) * 2);
          L(W * 0.56, by, W * 0.66, yy, GOLD, 1, 0.25 * o);
          R(W * 0.66, yy - 6, W * 0.2, 12, "#FCF9F0", o);
          ctx.strokeStyle = GOLD;
          ctx.globalAlpha = 0.5 * o;
          ctx.strokeRect(W * 0.66, yy - 6, W * 0.2, 12);
          ctx.globalAlpha = 1;
          R(W * 0.68, yy - 2, W * 0.16 * 0.7, 2, GOLD, 0.8 * o);
        }
        break;
      }

      /* CROSS CHECK PASS: two values slide together and merge */
      case "xpass": {
        const k = Math.min(1, ((a * 0.6) % 2) / 1.2);
        const lx = W * 0.2 + W * 0.28 * k,
          rx = W * 0.8 - W * 0.28 * k,
          y = H * 0.5;
        R(lx - 24, y - 9, 48, 18, "#F5F9F5", 1);
        ctx.strokeStyle = OK;
        ctx.globalAlpha = 0.5;
        ctx.strokeRect(lx - 24, y - 9, 48, 18);
        ctx.globalAlpha = 1;
        R(rx - 24, y - 9, 48, 18, "#F5F9F5", 1);
        ctx.strokeStyle = OK;
        ctx.globalAlpha = 0.5;
        ctx.strokeRect(rx - 24, y - 9, 48, 18);
        ctx.globalAlpha = 1;
        TX("8,412,000", lx, y + 3.5, OK, 9);
        TX("8,409,400", rx, y + 3.5, OK, 9);
        if (k > 0.94) {
          TX("0.03% apart · agree", W * 0.5, H * 0.84, OK, 9);
          ctx.strokeStyle = OK;
          ctx.globalAlpha = 0.35;
          ctx.beginPath();
          ctx.arc(W * 0.5, y, 34, 0, 7);
          ctx.stroke();
          ctx.globalAlpha = 1;
        } else {
          L(lx + 26, y, rx - 26, y, FAINT, 1, 0.5);
        }
        TX("two sources", W * 0.5, H * 0.2, FAINT, 9);
        break;
      }

      /* CROSS CHECK FAIL: they converge, stop short, and the gap is measured */
      case "xfail": {
        const k = Math.min(1, ((a * 0.5) % 2.4) / 1.1);
        const lx = W * 0.2 + W * 0.2 * k,
          rx = W * 0.8 - W * 0.2 * k,
          y = H * 0.48;
        R(lx - 24, y - 9, 48, 18, "#FCF6F3", 1);
        ctx.strokeStyle = STOP;
        ctx.globalAlpha = 0.55;
        ctx.strokeRect(lx - 24, y - 9, 48, 18);
        ctx.globalAlpha = 1;
        R(rx - 24, y - 9, 48, 18, "#FCF6F3", 1);
        ctx.strokeStyle = STOP;
        ctx.globalAlpha = 0.55;
        ctx.strokeRect(rx - 24, y - 9, 48, 18);
        ctx.globalAlpha = 1;
        TX("380,000", lx, y + 3.5, STOP, 9);
        TX("421,300", rx, y + 3.5, STOP, 9);
        if (k > 0.9) {
          const g = (a * 3) % 1;
          ctx.setLineDash([3, 3]);
          L(lx + 26, y, rx - 26, y, STOP, 1, 0.6);
          ctx.setLineDash([]);
          L(lx + 26, y - 7, lx + 26, y + 7, STOP, 1.4);
          L(rx - 26, y - 7, rx - 26, y + 7, STOP, 1.4);
          TX("10.9% apart", W * 0.5, y - 14, STOP, 9);
          TX("will not pick one", W * 0.5, H * 0.86, STOP, 9, 0.5 + Math.sin(a * 3) * 0.3);
        }
        break;
      }

      /* EMPTY: a sweep across an empty field that returns nothing */
      case "empty": {
        const k = (a * 0.42) % 1.8;
        for (let i = 0; i < 7; i++)
          for (let j = 0; j < 12; j++) {
            const x = W * 0.14 + j * ((W * 0.72) / 11),
              y = H * 0.2 + i * 10;
            P(x, y, 1.4, FAINT, 0.35);
          }
        const sx = W * 0.14 + (k % 1) * W * 0.72;
        L(sx, H * 0.14, sx, H * 0.78, STOP, 1.2, 0.55);
        if (k > 1.1) TX("no second source", W * 0.5, H * 0.92, STOP, 9);
        else TX("searching 9 files", W * 0.5, H * 0.92, FAINT, 9);
        break;
      }

      /* FIND: reading past the task, one line lights up off to the side */
      case "find": {
        const k = (a * 0.4) % 2;
        for (let i = 0; i < 10; i++) {
          const y = H * 0.16 + i * 7.4,
            task = i < 6;
          R(W * 0.14, y, W * 0.4 * (0.5 + ((i * 23) % 40) / 100), 2.5, task ? FAINT : k > 1 ? GOLD : FAINT, task ? 0.4 : k > 1 ? 1 : 0.3);
        }
        if (k > 1.05) {
          const o = Math.min(1, (k - 1.05) * 3);
          const y = H * 0.16 + 8 * 7.4;
          L(W * 0.56, y, W * 0.68, y, GOLD, 1, 0.5 * o);
          R(W * 0.68, y - 8, W * 0.2, 16, "#FCF9F0", o);
          ctx.strokeStyle = GOLD;
          ctx.globalAlpha = 0.6 * o;
          ctx.strokeRect(W * 0.68, y - 8, W * 0.2, 16);
          ctx.globalAlpha = 1;
          TX("§9.3", W * 0.78, y + 3, GOLD, 9, o);
          TX("outside the task", W * 0.5, H * 0.93, GOLD, 9, o);
        } else TX("reading for concentration", W * 0.5, H * 0.93, FAINT, 9);
        break;
      }

      /* WAIT: the run held, a pulse going out and nothing returning */
      case "wait": {
        P(W * 0.24, H * 0.5, 5, INK);
        P(W * 0.76, H * 0.5, 5, FAINT, 0.8);
        ctx.setLineDash([3, 5]);
        L(W * 0.24, H * 0.5, W * 0.76, H * 0.5, FAINT, 1, 0.5);
        ctx.setLineDash([]);
        const r = (a * 0.55) % 1;
        ctx.strokeStyle = STOP;
        ctx.globalAlpha = (1 - r) * 0.55;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(W * 0.76, H * 0.5, 5 + r * 22, 0, 7);
        ctx.stroke();
        ctx.globalAlpha = 1;
        for (let i = 0; i < 2; i++) R(W * 0.2 + i * 10, H * 0.72, 6, 10, STOP, 0.5);
        TX("2 items held", W * 0.5, H * 0.92, STOP, 9);
        break;
      }

      /* PROPAGATE: one change washing through dependent figures */
      case "prop": {
        const k = (a * 0.7) % 1.7;
        const nodes = [
          [W * 0.2, H * 0.5],
          [W * 0.42, H * 0.28],
          [W * 0.42, H * 0.72],
          [W * 0.64, H * 0.5],
          [W * 0.84, H * 0.32],
          [W * 0.84, H * 0.68],
        ];
        const edges = [
          [0, 1],
          [0, 2],
          [1, 3],
          [2, 3],
          [3, 4],
          [3, 5],
        ];
        edges.forEach(([i, j]) => L(nodes[i][0], nodes[i][1], nodes[j][0], nodes[j][1], FAINT, 1, 0.5));
        nodes.forEach((n, i) => {
          const d = [0, 1, 1, 2, 3, 3][i] * 0.28,
            on = k > d;
          P(n[0], n[1], on ? 4.4 : 3.4, on ? BLUE : FAINT, on ? 1 : 0.5);
          if (on && k - d < 0.3) {
            ctx.strokeStyle = BLUE;
            ctx.globalAlpha = (1 - (k - d) / 0.3) * 0.5;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.arc(n[0], n[1], 5 + (k - d) * 30, 0, 7);
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        });
        TX("burn → runway → 4 figures", W * 0.5, H * 0.93, BLUE, 9);
        break;
      }

      /* EVAL: nine tests resolving, two failing */
      case "eval": {
        const k = ((a * 0.55) % 2.4) * 9,
          bad = [0, 1];
        for (let i = 0; i < 9; i++) {
          const x = W * 0.14 + i * ((W * 0.72) / 8),
            on = k > i,
            f = bad.includes(i);
          R(x - 7, H * 0.32, 14, H * 0.3, on ? (f ? "#FCF6F3" : "#F5F9F5") : "#F5F2EA", 1);
          ctx.strokeStyle = on ? (f ? STOP : OK) : FAINT;
          ctx.globalAlpha = on ? 0.7 : 0.3;
          ctx.strokeRect(x - 7, H * 0.32, 14, H * 0.3);
          ctx.globalAlpha = 1;
          if (on && !f) {
            L(x - 3, H * 0.47, x - 1, H * 0.51, OK, 1.6);
            L(x - 1, H * 0.51, x + 4, H * 0.42, OK, 1.6);
          }
          if (on && f) {
            L(x - 3.5, H * 0.42, x + 3.5, H * 0.52, STOP, 1.6);
            L(x + 3.5, H * 0.42, x - 3.5, H * 0.52, STOP, 1.6);
          }
        }
        TX("credit-box-gold-v3", W * 0.5, H * 0.22, FAINT, 9);
        if (k > 9) TX("7 pass · 2 exceptions", W * 0.5, H * 0.86, INK, 9);
        break;
      }

      /* FETCH: leaving the closed room for the public record */
      case "fetch": {
        const k = (a * 0.4) % 2;
        ctx.setLineDash([2, 4]);
        ctx.strokeStyle = FAINT;
        ctx.globalAlpha = 0.6;
        ctx.lineWidth = 1;
        ctx.strokeRect(W * 0.08, H * 0.22, W * 0.28, H * 0.56);
        ctx.globalAlpha = 1;
        ctx.setLineDash([]);
        TX("data room", W * 0.22, H * 0.16, FAINT, 9);
        for (let i = 0; i < 4; i++) R(W * 0.12 + i * 13, H * 0.4, 7, H * 0.22, FAINT, 0.4);
        ctx.strokeStyle = GOLD;
        ctx.globalAlpha = 0.75;
        ctx.lineWidth = 1.4;
        ctx.strokeRect(W * 0.64, H * 0.22, W * 0.28, H * 0.56);
        ctx.globalAlpha = 1;
        TX("public record", W * 0.78, H * 0.16, GOLD, 9);
        const tv = Math.min(1, k),
          x = W * 0.38 + W * 0.24 * tv;
        ctx.setLineDash([3, 4]);
        L(W * 0.38, H * 0.5, W * 0.62, H * 0.5, FAINT, 1, 0.45);
        ctx.setLineDash([]);
        P(x, H * 0.5, 3.6, GOLD);
        for (let i = 1; i < 4; i++) P(x - i * 7, H * 0.5, 2.2, GOLD, 0.3 - i * 0.06);
        if (k > 1.1) {
          const o = Math.min(1, (k - 1.1) * 3);
          for (let i = 0; i < 3; i++) R(W * 0.68 + i * 14, H * 0.4, 9, H * 0.22, i === 1 ? STOP : GOLD, (i === 1 ? 0.9 : 0.45) * o);
          TX("3 filings", W * 0.78, H * 0.92, STOP, 9, o);
        }
        break;
      }

      /* STACK: the capital structure redrawn with someone already ahead of you */
      case "stack": {
        const k = (a * 0.45) % 2.2;
        const bars = [
          ["Meridian · blanket lien", STOP, 1],
          ["this facility · $6.0M", GOLD, 0],
          ["equity", FAINT, 0],
        ];
        bars.forEach((b, i) => {
          const born = k > i * 0.4,
            e = Math.min(1, Math.max(0, (k - i * 0.4) * 3));
          const y = H * 0.26 + i * 20,
            w = W * 0.5 * e;
          R(W * 0.24, y, w, 14, b[1], born ? (i === 0 ? 0.85 : 0.5) : 0);
          ctx.strokeStyle = b[1];
          ctx.globalAlpha = born ? 0.7 : 0;
          ctx.strokeRect(W * 0.24, y, w, 14);
          ctx.globalAlpha = 1;
          TX(b[0], W * 0.24 + w / 2, y + 9.5, i === 0 ? "#FFF" : INK, 8.5, born ? (i === 0 ? 1 : 0.85) : 0);
          if (i === 0 && born) {
            TX("senior", W * 0.24 - 24, y + 9.5, STOP, 8, 1);
          }
        });
        if (k > 1.2) TX("you would be second", W * 0.5, H * 0.9, STOP, 9, Math.min(1, (k - 1.2) * 3));
        break;
      }

      /* PRECEDENT: the firm's own prior decisions sorting into approved and declined */
      case "prec": {
        const k = (a * 0.45) % 2.2;
        TX("approved", W * 0.26, H * 0.18, OK, 9);
        TX("declined", W * 0.74, H * 0.18, STOP, 9);
        L(W * 0.5, H * 0.24, W * 0.5, H * 0.8, FAINT, 1, 0.4);
        [
          [0, "27%"],
          [1, "34%"],
          [0, "24%"],
        ].forEach((d, i) => {
          const born = k > i * 0.34,
            e = Math.min(1, Math.max(0, (k - i * 0.34) * 3));
          const sx = W * 0.5,
            tx = d[0] ? W * 0.74 : W * 0.26,
            x = sx + (tx - sx) * e,
            y = H * 0.36 + i * 14;
          R(x - 18, y - 6, 36, 12, d[0] ? "#FCF6F3" : "#F5F9F5", born ? 1 : 0);
          ctx.strokeStyle = d[0] ? STOP : OK;
          ctx.globalAlpha = born ? 0.6 : 0;
          ctx.strokeRect(x - 18, y - 6, 36, 12);
          ctx.globalAlpha = 1;
          TX(d[1], x, y + 3, d[0] ? STOP : OK, 8.5, born ? 1 : 0);
        });
        if (k > 1.3) TX("this one resembles the decline", W * 0.5, H * 0.92, STOP, 9, Math.min(1, (k - 1.3) * 3));
        break;
      }

      default: {
        L(W * 0.14, H * 0.5, W * 0.86, H * 0.5, FAINT, 1, 0.5);
        P(W * 0.14 + ((a * 0.2) % 1) * W * 0.72, H * 0.5, 3, GOLD);
      }
    }
  };
})();
