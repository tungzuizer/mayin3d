/**
 * Bộ phát Video Mô Phỏng (Canvas 60fps chuẩn Retina cho iPad & Desktop)
 * Chạy 100% offline, không cần YouTube, không bị giật hay quảng cáo trên iPad.
 * Mỗi câu hỏi có 1 cảnh mô phỏng riêng với điều khiển Phát / Tạm dừng / Xem lại.
 */

(() => {
  const DURATION_SEC = 6.0;

  function roundRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function drawGridBg(ctx, w, h) {
    ctx.fillStyle = "#FAF9F5";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(23, 25, 30, 0.055)";
    ctx.lineWidth = 1;
    const step = 24;
    ctx.beginPath();
    for (let x = step; x < w; x += step) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
    }
    for (let y = step; y < h; y += step) {
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
    }
    ctx.stroke();
  }

  function drawBadge(ctx, text, x, y, bg = "#181B22", fg = "#FFFFFF") {
    ctx.save();
    ctx.font = "700 12px 'Be Vietnam Pro', 'Segoe UI', sans-serif";
    const padX = 10;
    const textW = ctx.measureText(text).width;
    roundRect(ctx, x, y, textW + padX * 2, 24, 12);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.fillStyle = fg;
    ctx.textBaseline = "middle";
    ctx.fillText(text, x + padX, y + 12.5);
    ctx.restore();
  }

  function drawNozzle(ctx, cx, tipY) {
    ctx.save();
    // Carriage
    roundRect(ctx, cx - 16, tipY - 30, 32, 20, 5);
    ctx.fillStyle = "#1F232B";
    ctx.fill();
    roundRect(ctx, cx - 9, tipY - 25, 18, 9, 2);
    ctx.fillStyle = "#EA580C";
    ctx.fill();
    // Brass cone
    ctx.beginPath();
    ctx.moveTo(cx - 7, tipY - 10);
    ctx.lineTo(cx + 7, tipY - 10);
    ctx.lineTo(cx + 2, tipY);
    ctx.lineTo(cx - 2, tipY);
    ctx.closePath();
    ctx.fillStyle = "#D97706";
    ctx.fill();
    // Glowing molten dot
    ctx.beginPath();
    ctx.arc(cx, tipY + 1, 3, 0, Math.PI * 2);
    ctx.fillStyle = "#FB923C";
    ctx.fill();
    ctx.restore();
  }

  // --- Hàm vẽ dùng chung cho các cảnh 41–100 ---
  const clamp01 = (t) => Math.max(0, Math.min(1, t));

  function fillBox(ctx, x, y, w, h, r, color) {
    roundRect(ctx, x, y, w, h, r);
    ctx.fillStyle = color;
    ctx.fill();
  }

  function drawPoly(ctx, points, color) {
    ctx.beginPath();
    points.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  function drawPath(ctx, points, color, width = 3, dash = []) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.setLineDash(dash);
    ctx.beginPath();
    points.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.stroke();
    ctx.restore();
  }

  function drawDot(ctx, x, y, r, color) {
    ctx.beginPath();
    ctx.arc(x, y, Math.max(0, r), 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, width = 4) {
    const a = Math.atan2(y2 - y1, x2 - x1);
    const s = 5 + width * 1.6;
    drawPath(ctx, [[x1, y1], [x2 - Math.cos(a) * s * 0.7, y2 - Math.sin(a) * s * 0.7]], color, width);
    drawPoly(
      ctx,
      [
        [x2, y2],
        [x2 - Math.cos(a - 0.5) * s, y2 - Math.sin(a - 0.5) * s],
        [x2 - Math.cos(a + 0.5) * s, y2 - Math.sin(a + 0.5) * s]
      ],
      color
    );
  }

  function drawText(ctx, text, x, y, size = 13, color = "#334155", align = "center") {
    ctx.save();
    ctx.font = `700 ${size}px 'Be Vietnam Pro', 'Segoe UI', sans-serif`;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  function drawGear(ctx, cx, cy, r, angle, color, hole = "#FAF9F5") {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.fillStyle = color;
    for (let i = 0; i < 10; i++) {
      ctx.rotate(Math.PI / 5);
      ctx.fillRect(-r * 0.14, -r * 1.18, r * 0.28, r * 0.4);
    }
    ctx.restore();
    drawDot(ctx, cx, cy, r, color);
    drawDot(ctx, cx, cy, r * 0.34, hole);
  }

  function drawDivider(ctx, w, h) {
    drawPath(ctx, [[w / 2, 46], [w / 2, h - 22]], "#D6D3C9", 1.5, [5, 6]);
  }

  // Cảnh dạng thẻ: các bước hiện lần lượt (dùng cho câu tính toán, quy tắc)
  function stepCards(title, titleColor, cards) {
    return (ctx, w, h, p) => {
      drawGridBg(ctx, w, h);
      const gap = 14;
      const cw = (w - 40 - gap * (cards.length - 1)) / cards.length;
      cards.forEach((card, i) => {
        const t = clamp01(p * (cards.length + 1.2) - i);
        ctx.save();
        ctx.globalAlpha = 0.18 + 0.82 * t;
        const x = 20 + i * (cw + gap);
        const y = 66 + (1 - t) * 10;
        fillBox(ctx, x, y, cw, 132, 14, "#FFFFFF");
        fillBox(ctx, x, y, cw, 8, 4, card.color);
        drawText(ctx, card.big, x + cw / 2, y + 56, card.size || 24, card.color);
        drawText(ctx, card.small, x + cw / 2, y + 98, 12.5, "#475569");
        ctx.restore();
      });
      drawBadge(ctx, title, 16, 14, titleColor);
    };
  }

  const SCENES = {
    // 1. Xây chồng từng lớp nhựa từ dưới lên
    layers(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const bedY = h - 34;
      // Frame
      ctx.fillStyle = "#D4D1C7";
      roundRect(ctx, 44, 24, 12, bedY - 20, 4);
      ctx.fill();
      roundRect(ctx, w - 56, 24, 12, bedY - 20, 4);
      ctx.fill();
      roundRect(ctx, 44, 22, w - 88, 12, 4);
      ctx.fill();
      // Bed
      ctx.fillStyle = "#23262F";
      roundRect(ctx, 72, bedY, w - 144, 12, 4);
      ctx.fill();

      const totalLayers = 12;
      const exactLayer = Math.min(totalLayers, p * (totalLayers + 1.2));
      const fullLayers = Math.floor(exactLayer);
      const partial = exactLayer - fullLayers;
      const layerH = 10;

      // Car/house silhouette width per layer
      for (let i = 0; i < totalLayers; i++) {
        const ly = bedY - (i + 1) * layerH;
        const fullW = i < 5 ? 150 : i < 9 ? 110 : Math.max(40, 110 - (i - 8) * 20);
        const startX = w / 2 - fullW / 2;

        if (i < fullLayers) {
          roundRect(ctx, startX, ly + 1, fullW, layerH - 2, 3);
          ctx.fillStyle = i % 2 === 0 ? "#EA580C" : "#F97316";
          ctx.fill();
        } else if (i === fullLayers && fullLayers < totalLayers) {
          const dirRight = i % 2 === 0;
          const drawnW = fullW * Math.min(1, partial);
          const x = dirRight ? startX : startX + fullW - drawnW;
          roundRect(ctx, x, ly + 1, Math.max(4, drawnW), layerH - 2, 3);
          ctx.fillStyle = "#FB923C";
          ctx.fill();

          const nozzleX = dirRight ? startX + drawnW : x;
          // Gantry bar
          ctx.fillStyle = "#8C92A0";
          ctx.fillRect(56, ly - 24, w - 112, 6);
          drawNozzle(ctx, nozzleX, ly + 1);
        }
      }
      if (fullLayers >= totalLayers) {
        const topY = bedY - totalLayers * layerH;
        ctx.fillStyle = "#8C92A0";
        ctx.fillRect(56, topY - 34, w - 112, 6);
        drawNozzle(ctx, w / 2, topY - 10);
      }

      drawBadge(ctx, `Đang đắp từng lớp: ${Math.min(fullLayers + 1, totalLayers)}/${totalLayers}`, 16, 14, "#181B22");
    },

    // 2. So sánh 2D (phẳng) vs 3D (nổi khối có chiều cao)
    "2d_vs_3d"(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const mid = w / 2;
      ctx.strokeStyle = "#D6D3C9";
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(mid, 24);
      ctx.lineTo(mid, h - 24);
      ctx.stroke();
      ctx.setLineDash([]);

      // Left: Flat 2D paper
      drawBadge(ctx, "In giấy (2D - phẳng)", 24, 16, "#64748B");
      ctx.fillStyle = "#FFFFFF";
      ctx.strokeStyle = "#CBD5E1";
      ctx.lineWidth = 2;
      roundRect(ctx, 44, 68, mid - 88, 134, 8);
      ctx.fill();
      ctx.stroke();
      // Flat square inside paper
      ctx.fillStyle = "#FDBA74";
      ctx.strokeStyle = "#EA580C";
      ctx.fillRect(78, 102, mid - 156, 66);
      ctx.strokeRect(78, 102, mid - 156, 66);
      ctx.fillStyle = "#475569";
      ctx.font = "600 12px 'Be Vietnam Pro', sans-serif";
      ctx.fillText("Chỉ có Dài & Rộng", 62, 188);

      // Right: 3D rising block with height
      drawBadge(ctx, "In 3D (+ Chiều cao!)", mid + 24, 16, "#EA580C");
      const lift = Math.min(1, Math.sin(p * Math.PI) * 1.15);
      const extrudeH = 12 + lift * 76;
      const cx = mid + (w - mid) / 2;
      const baseY = h - 42;
      const rw = 58;
      const rh = 24;

      // Bottom base shadow
      ctx.beginPath();
      ctx.moveTo(cx, baseY - rh);
      ctx.lineTo(cx + rw, baseY);
      ctx.lineTo(cx, baseY + rh);
      ctx.lineTo(cx - rw, baseY);
      ctx.closePath();
      ctx.fillStyle = "rgba(23,25,30,0.12)";
      ctx.fill();

      // Left face
      ctx.beginPath();
      ctx.moveTo(cx - rw, baseY);
      ctx.lineTo(cx, baseY + rh);
      ctx.lineTo(cx, baseY + rh - extrudeH);
      ctx.lineTo(cx - rw, baseY - extrudeH);
      ctx.closePath();
      ctx.fillStyle = "#EA580C";
      ctx.fill();

      // Right face
      ctx.beginPath();
      ctx.moveTo(cx + rw, baseY);
      ctx.lineTo(cx, baseY + rh);
      ctx.lineTo(cx, baseY + rh - extrudeH);
      ctx.lineTo(cx + rw, baseY - extrudeH);
      ctx.closePath();
      ctx.fillStyle = "#C2410C";
      ctx.fill();

      // Top face
      ctx.beginPath();
      ctx.moveTo(cx, baseY - rh - extrudeH);
      ctx.lineTo(cx + rw, baseY - extrudeH);
      ctx.lineTo(cx, baseY + rh - extrudeH);
      ctx.lineTo(cx - rw, baseY - extrudeH);
      ctx.closePath();
      ctx.fillStyle = "#FB923C";
      ctx.fill();

      // Up arrow indicating height
      const ax = cx + rw + 18;
      ctx.strokeStyle = "#0F766E";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(ax, baseY);
      ctx.lineTo(ax, baseY - extrudeH);
      ctx.stroke();
      ctx.fillStyle = "#0F766E";
      ctx.beginPath();
      ctx.moveTo(ax, baseY - extrudeH - 8);
      ctx.lineTo(ax - 6, baseY - extrudeH + 3);
      ctx.lineTo(ax + 6, baseY - extrudeH + 3);
      ctx.closePath();
      ctx.fill();
    },

    // 3. Cuộn sợi nhựa quay cấp vào đầu phun
    spool(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const sx = 128;
      const sy = h / 2 + 8;
      const angle = p * Math.PI * 4;

      // Filament strand curving to nozzle
      const nx = w - 120 + Math.sin(p * Math.PI * 6) * 28;
      const bedY = h - 36;
      ctx.strokeStyle = "#EA580C";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(sx + 50, sy - 20);
      ctx.bezierCurveTo(sx + 130, 26, nx - 20, 42, nx, bedY - 46);
      ctx.stroke();

      // Rotating spool
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.arc(0, 0, 56, 0, Math.PI * 2);
      ctx.fillStyle = "#23262F";
      ctx.fill();
      // Wound orange filament rings
      for (let r = 46; r >= 26; r -= 6) {
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.strokeStyle = r % 12 === 0 ? "#EA580C" : "#FB923C";
        ctx.lineWidth = 4.5;
        ctx.stroke();
      }
      // Spokes to make spin obvious
      ctx.strokeStyle = "#94A3B8";
      ctx.lineWidth = 3;
      for (let k = 0; k < 4; k++) {
        const a = (k * Math.PI) / 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 14, Math.sin(a) * 14);
        ctx.lineTo(Math.cos(a) * 52, Math.sin(a) * 52);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(0, 0, 15, 0, Math.PI * 2);
      ctx.fillStyle = "#FAF9F5";
      ctx.fill();
      ctx.restore();

      // Build plate + nozzle on right
      ctx.fillStyle = "#23262F";
      roundRect(ctx, w - 190, bedY, 140, 10, 4);
      ctx.fill();
      ctx.fillStyle = "#EA580C";
      roundRect(ctx, w - 155, bedY - 16, 70, 15, 3);
      ctx.fill();
      drawNozzle(ctx, nx, bedY - 16);

      drawBadge(ctx, "Cuộn sợi nhựa cấp liên tục vào đầu phun", 16, 14, "#181B22");
    },

    // 4. Ngô & mía -> Nhựa sinh học PLA
    corn_pla(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const cy = h / 2 + 12;

      // Corn cob icon on left
      ctx.save();
      ctx.translate(95, cy);
      // Green leaves
      ctx.fillStyle = "#16A34A";
      ctx.beginPath();
      ctx.ellipse(-18, 22, 14, 34, -0.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(18, 22, 14, 34, 0.45, 0, Math.PI * 2);
      ctx.fill();
      // Yellow corn body
      ctx.fillStyle = "#FACC15";
      ctx.beginPath();
      ctx.ellipse(0, -4, 24, 42, 0, 0, Math.PI * 2);
      ctx.fill();
      // Kernels
      ctx.fillStyle = "#EAB308";
      for (let r = -28; r <= 20; r += 11) {
        for (let c = -12; c <= 12; c += 12) {
          ctx.beginPath();
          ctx.arc(c, r, 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();

      // Animated flowing eco particles in center
      for (let i = 0; i < 6; i++) {
        const prog = (p + i / 6) % 1;
        const x = 148 + prog * (w - 300);
        const y = cy + Math.sin(prog * Math.PI * 3) * 14;
        ctx.beginPath();
        ctx.arc(x, y, 6 - Math.abs(prog - 0.5) * 4, 0, Math.PI * 2);
        ctx.fillStyle = prog < 0.5 ? "#22C55E" : "#F97316";
        ctx.fill();
      }

      // Eco spool on right
      const rx = w - 105;
      ctx.save();
      ctx.translate(rx, cy);
      ctx.rotate(p * Math.PI * 2);
      ctx.beginPath();
      ctx.arc(0, 0, 44, 0, Math.PI * 2);
      ctx.fillStyle = "#1F232B";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 0, 32, 0, Math.PI * 2);
      ctx.strokeStyle = "#EA580C";
      ctx.lineWidth = 10;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 12, 0, Math.PI * 2);
      ctx.fillStyle = "#FAF9F5";
      ctx.fill();
      ctx.restore();

      drawBadge(ctx, "Tinh bột thực vật", 36, h - 38, "#15803D");
      drawBadge(ctx, "Sợi nhựa sinh học", w - 172, h - 38, "#EA580C");
      drawBadge(ctx, "Nguồn gốc thiên nhiên · Thân thiện", 16, 14, "#0F766E");
    },

    // 5. Súng bắn keo nến vs Đầu phun 3D
    glue_nozzle(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const mid = w / 2;
      const sweep = Math.sin(p * Math.PI * 2) * 36;

      ctx.strokeStyle = "#D6D3C9";
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(mid, 24);
      ctx.lineTo(mid, h - 24);
      ctx.stroke();
      ctx.setLineDash([]);

      // Left: Craft hot glue gun
      drawBadge(ctx, "Súng bắn keo nến", 24, 16, "#2563EB");
      const gx = mid / 2 + sweep * 0.6;
      const gy = 112;
      // Glue stick entering back
      ctx.fillStyle = "#E2E8F0";
      roundRect(ctx, gx - 72, gy - 10, 34, 10, 4);
      ctx.fill();
      // Gun body
      ctx.fillStyle = "#2563EB";
      roundRect(ctx, gx - 42, gy - 16, 62, 24, 8);
      ctx.fill();
      roundRect(ctx, gx - 34, gy + 4, 18, 34, 6);
      ctx.fill();
      // Tip
      ctx.fillStyle = "#94A3B8";
      ctx.beginPath();
      ctx.moveTo(gx + 20, gy - 10);
      ctx.lineTo(gx + 36, gy - 4);
      ctx.lineTo(gx + 20, gy + 2);
      ctx.closePath();
      ctx.fill();
      // Melted glue bead wave below
      ctx.strokeStyle = "#60A5FA";
      ctx.lineWidth = 6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(36, 178);
      ctx.lineTo(gx + 36, 178);
      ctx.stroke();

      // Right: 3D Printer Nozzle
      drawBadge(ctx, "Đầu phun máy in 3D", mid + 24, 16, "#EA580C");
      const nx = mid + (w - mid) / 2 + sweep;
      const bedY = 178;
      // Vertical filament entering top
      ctx.strokeStyle = "#EA580C";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(nx, 54);
      ctx.lineTo(nx, bedY - 30);
      ctx.stroke();
      drawNozzle(ctx, nx, bedY - 4);
      // Printed neat line
      ctx.strokeStyle = "#EA580C";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(mid + 36, bedY);
      ctx.lineTo(nx, bedY);
      ctx.stroke();
    },

    // 6. So sánh nhiệt độ 100°C nước sôi vs 200°C đầu phun
    hot_200c(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const pulse = 0.5 + 0.5 * Math.sin(p * Math.PI * 8);

      // Left thermometer: Boiling water 100°C
      const lx = w * 0.3;
      const baseY = h - 42;
      roundRect(ctx, lx - 14, 52, 28, 120, 14);
      ctx.fillStyle = "#E2E8F0";
      ctx.fill();
      roundRect(ctx, lx - 8, 108, 16, 62, 8);
      ctx.fillStyle = "#F59E0B";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(lx, baseY - 4, 20, 0, Math.PI * 2);
      ctx.fillStyle = "#F59E0B";
      ctx.fill();
      drawBadge(ctx, "Nước sôi: 100°C", lx - 58, 16, "#B45309");

      // Right thermometer: 3D Nozzle 200°C
      const rx = w * 0.7;
      roundRect(ctx, rx - 14, 52, 28, 120, 14);
      ctx.fillStyle = "#FEE2E2";
      ctx.fill();
      roundRect(ctx, rx - 8, 60, 16, 110, 8);
      ctx.fillStyle = "#DC2626";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(rx, baseY - 4, 20, 0, Math.PI * 2);
      ctx.fillStyle = "#DC2626";
      ctx.fill();

      // Pulsing heat waves around right nozzle
      ctx.strokeStyle = `rgba(220, 38, 38, ${0.35 + pulse * 0.55})`;
      ctx.lineWidth = 3;
      for (let i = 0; i < 3; i++) {
        const waveY = 92 + i * 24 - ((p * 40) % 18);
        ctx.beginPath();
        ctx.arc(rx + 46, waveY, 12 + i * 3, -0.8, 0.8);
        ctx.stroke();
      }
      drawNozzle(ctx, rx + 42, 126);
      drawBadge(ctx, "Đầu phun: ~200°C!", rx - 66, 16, "#DC2626");

      // Warning pill bottom center
      drawBadge(ctx, "Nóng gấp đôi nước sôi — Chỉ xem bằng mắt!", w / 2 - 142, h - 34, "#181B22");
    },

    // 7. Quy trình 3 bước làm móc khóa
    workflow_3step(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const step = Math.floor(p * 3) % 3;
      const boxW = (w - 96) / 3;
      const labels = [
        { num: "Bước 1", title: "Vẽ / tải 3D", color: "#2563EB" },
        { num: "Bước 2", title: "Cắt lớp", color: "#D97706" },
        { num: "Bước 3", title: "Máy in chạy", color: "#EA580C" }
      ];

      labels.forEach((item, idx) => {
        const bx = 24 + idx * (boxW + 24);
        const by = 52;
        const active = idx <= step;
        roundRect(ctx, bx, by, boxW, 134, 14);
        ctx.fillStyle = active ? "#FFFFFF" : "#F1F0EA";
        ctx.fill();
        ctx.lineWidth = idx === step ? 3 : 1.5;
        ctx.strokeStyle = idx === step ? item.color : "#D6D3C9";
        ctx.stroke();

        drawBadge(ctx, item.num, bx + 12, by + 12, active ? item.color : "#94A3B8");

        // Simple graphic inside each box
        const cx = bx + boxW / 2;
        const cy = by + 76;
        if (idx === 0) {
          // Star keychain on screen
          ctx.fillStyle = active ? "#3B82F6" : "#CBD5E1";
          roundRect(ctx, cx - 28, cy - 18, 56, 36, 6);
          ctx.fill();
          ctx.fillStyle = "#FFFFFF";
          ctx.beginPath();
          ctx.arc(cx, cy, 10, 0, Math.PI * 2);
          ctx.fill();
        } else if (idx === 1) {
          // Sliced layers icon
          for (let k = 0; k < 5; k++) {
            roundRect(ctx, cx - 26, cy - 20 + k * 9, 52, 5, 2);
            ctx.fillStyle = active ? "#F59E0B" : "#CBD5E1";
            ctx.fill();
          }
        } else {
          // Mini finished orange keychain
          roundRect(ctx, cx - 30, cy - 14, 60, 28, 14);
          ctx.fillStyle = active ? "#EA580C" : "#CBD5E1";
          ctx.fill();
          ctx.beginPath();
          ctx.arc(cx - 16, cy, 5, 0, Math.PI * 2);
          ctx.fillStyle = "#FAF9F5";
          ctx.fill();
        }

        ctx.fillStyle = "#17191E";
        ctx.font = "700 13px 'Be Vietnam Pro', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(item.title, cx, by + 120);
        ctx.textAlign = "left";

        if (idx < 2) {
          const ax = bx + boxW + 4;
          ctx.fillStyle = idx < step ? "#EA580C" : "#94A3B8";
          ctx.font = "800 18px sans-serif";
          ctx.fillText("→", ax, by + 74);
        }
      });

      drawBadge(ctx, "Từ ý tưởng máy tính đến sản phẩm cầm tay", 16, 14, "#181B22");
    },

    // 8. Thái lát bánh mì / mô hình 3D (Slicer)
    slicer_bread(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const fan = Math.sin(p * Math.PI); // fans layers apart smoothly
      const count = 9;
      const cx = w / 2;

      for (let i = 0; i < count; i++) {
        const yBase = h - 38 - i * (13 + fan * 6);
        const sliceW = 154 - i * 10;
        const x = cx - sliceW / 2;
        roundRect(ctx, x, yBase, sliceW, 10, 4);
        ctx.fillStyle = i % 2 === 0 ? "#EA580C" : "#FB923C";
        ctx.fill();
        ctx.strokeStyle = "#FFFFFF";
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      // Scanning laser slicer bar sweeping up and down
      const scanY = 44 + ((p * 2) % 1) * (h - 80);
      ctx.strokeStyle = "#0F766E";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx - 120, scanY);
      ctx.lineTo(cx + 120, scanY);
      ctx.stroke();

      drawBadge(ctx, "Cắt thành nhiều lát mỏng giống ổ bánh mì!", 16, 14, "#0F766E");
    },

    // 9. Lưới tổ ong rỗng bên trong (Infill)
    honeycomb_infill(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const cx = w / 2;
      const cy = h / 2 + 12;
      const boxW = 220;
      const boxH = 128;
      const bx = cx - boxW / 2;
      const by = cy - boxH / 2;

      // Clip interior & draw honeycomb lattice
      ctx.save();
      roundRect(ctx, bx, by, boxW, boxH, 16);
      ctx.fillStyle = "#FFF7ED";
      ctx.fill();
      ctx.clip();

      ctx.strokeStyle = "#EA580C";
      ctx.lineWidth = 2.2;
      const r = 16;
      const dx = r * 1.5;
      const dy = r * Math.sqrt(3);
      for (let col = -1; col < 12; col++) {
        for (let row = -1; row < 8; row++) {
          const hx = bx + col * dx;
          const hy = by + row * dy + (col % 2 ? dy / 2 : 0);
          ctx.beginPath();
          for (let k = 0; k < 6; k++) {
            const a = (Math.PI / 3) * k;
            const px = hx + Math.cos(a) * r;
            const py = hy + Math.sin(a) * r;
            if (k === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.stroke();
        }
      }

      // Sliding outer solid skin revealing the honeycomb
      const reveal = 0.25 + 0.7 * Math.sin(p * Math.PI);
      const coverW = boxW * (1 - reveal);
      ctx.fillStyle = "#16A34A";
      ctx.fillRect(bx, by, coverW, boxH);
      ctx.restore();

      // Thick outer wall frame
      roundRect(ctx, bx, by, boxW, boxH, 16);
      ctx.strokeStyle = "#15803D";
      ctx.lineWidth = 5;
      ctx.stroke();

      drawBadge(ctx, "Lưới tổ ong bên trong: Nhẹ · Bền · Tiết kiệm nhựa", 16, 14, "#15803D");
    },

    // 10. Trụ chống đỡ cánh tay dang ngang (Support)
    support_arms(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const cx = w / 2;
      const bedY = h - 32;
      ctx.fillStyle = "#23262F";
      roundRect(ctx, 70, bedY, w - 140, 10, 4);
      ctx.fill();

      // Phases: 0..0.65 printing body + gray supports + arms; 0.65..1 supports detach!
      const detaching = p > 0.68;
      const detachOffset = detaching ? ((p - 0.68) / 0.32) * 38 : 0;
      const buildProg = Math.min(1, p / 0.62);

      // Gray support pillars under left and right outstretched arms
      const armBottomY = bedY - 78;
      const supportH = Math.min(78, buildProg * 110);
      ctx.save();
      ctx.globalAlpha = detaching ? Math.max(0.15, 1 - detachOffset / 45) : 0.9;
      ctx.fillStyle = "#94A3B8";
      [-64, -44, 34, 54].forEach((ox) => {
        const slideX = ox < 0 ? -detachOffset : detachOffset;
        roundRect(ctx, cx + ox + slideX, bedY - supportH, 10, supportH, 2);
        ctx.fill();
      });
      ctx.restore();

      // Superhero body + legs
      const bodyH = Math.min(108, buildProg * 124);
      ctx.fillStyle = "#EA580C";
      roundRect(ctx, cx - 22, bedY - bodyH, 44, bodyH, 8);
      ctx.fill();

      // Outstretched arms appear once build reaches arm height
      if (buildProg > 0.65) {
        roundRect(ctx, cx - 76, armBottomY - 18, 152, 18, 8);
        ctx.fillStyle = "#F97316";
        ctx.fill();
        // Head
        ctx.beginPath();
        ctx.arc(cx, bedY - 122, 16, 0, Math.PI * 2);
        ctx.fillStyle = "#EA580C";
        ctx.fill();
      }

      const label = detaching
        ? "In xong: Tách bỏ trụ đỡ màu xám!"
        : "Dựng giàn giáo (Support) đỡ cánh tay dang ngang";
      drawBadge(ctx, label, 16, 14, detaching ? "#0F766E" : "#181B22");
    },

    // 11. Nhựa dẻo TPU uốn cong đàn hồi
    tpu_flex(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const bend = Math.sin(p * Math.PI * 4) * 44;
      const cx = w / 2;
      const cy = h / 2 + 12;

      ctx.save();
      ctx.strokeStyle = "#0D9488";
      ctx.lineWidth = 22;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(cx - 110, cy + bend * 0.45);
      ctx.quadraticCurveTo(cx, cy - bend, cx + 110, cy + bend * 0.45);
      ctx.stroke();

      // Highlight stripe
      ctx.strokeStyle = "#5EEAD4";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(cx - 98, cy + bend * 0.45 - 3);
      ctx.quadraticCurveTo(cx, cy - bend - 3, cx + 98, cy + bend * 0.45 - 3);
      ctx.stroke();
      ctx.restore();

      drawBadge(ctx, "Uốn dẻo đàn hồi như cao su — bật lại như cũ!", 16, 14, "#0F766E");
    },

    // 12. So sánh lớp dày (nhanh, thô) vs lớp mỏng (mịn, lâu hơn)
    layer_height(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const mid = w / 2;
      const bedY = h - 34;

      ctx.strokeStyle = "#D6D3C9";
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(mid, 24);
      ctx.lineTo(mid, h - 24);
      ctx.stroke();
      ctx.setLineDash([]);

      // Left: 5 thick coarse layers (finishes fast at p=0.45)
      drawBadge(ctx, "Lớp dày: Nhanh nhưng thô", 18, 14, "#B45309");
      const leftTotal = 5;
      const leftCount = Math.min(leftTotal, Math.ceil((p / 0.45) * leftTotal));
      for (let i = 0; i < leftCount; i++) {
        const lh = 22;
        const lw = 128 - i * 20;
        roundRect(ctx, mid / 2 - lw / 2, bedY - (i + 1) * lh, lw, lh - 2, 3);
        ctx.fillStyle = i % 2 === 0 ? "#EA580C" : "#FB923C";
        ctx.fill();
      }

      // Right: 22 ultra-thin smooth layers (takes full p=0..0.95)
      drawBadge(ctx, "Lớp mỏng: Siêu mịn, lâu hơn", mid + 18, 14, "#0F766E");
      const rightTotal = 22;
      const rightCount = Math.min(rightTotal, Math.ceil((p / 0.95) * rightTotal));
      for (let i = 0; i < rightCount; i++) {
        const lh = 5;
        const lw = 128 - (i / rightTotal) * 96;
        ctx.fillStyle = i % 2 === 0 ? "#0D9488" : "#14B8A6";
        ctx.fillRect(mid + (w - mid) / 2 - lw / 2, bedY - (i + 1) * lh, lw, lh - 0.4);
      }
    },

    // 13. Lỗi "đĩa mì Ý" khi lớp 1 không bám bàn
    spaghetti_fail(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const bedY = h - 34;
      ctx.fillStyle = "#23262F";
      roundRect(ctx, 64, bedY, w - 128, 10, 4);
      ctx.fill();

      // Detached tilted piece sliding off to the left
      const slip = Math.min(1, p * 2.2);
      ctx.save();
      ctx.translate(120 - slip * 26, bedY - 10);
      ctx.rotate(-0.28 * slip);
      roundRect(ctx, -30, -14, 60, 14, 3);
      ctx.fillStyle = "#94A3B8";
      ctx.fill();
      ctx.restore();

      // Tangled spaghetti loops growing on right
      const loops = Math.floor(4 + p * 18);
      ctx.strokeStyle = "#EA580C";
      ctx.lineWidth = 3;
      ctx.beginPath();
      let lastX = w / 2;
      let lastY = bedY - 22;
      for (let i = 0; i < loops; i++) {
        const lx = w / 2 + Math.sin(i * 1.9) * 56;
        const ly = bedY - 18 - (i * 2.4) + Math.cos(i * 2.5) * 14;
        ctx.quadraticCurveTo(lastX + 18, lastY - 16, lx, ly);
        lastX = lx;
        lastY = ly;
      }
      ctx.stroke();

      drawNozzle(ctx, lastX, Math.min(bedY - 40, lastY - 12));
      drawBadge(ctx, "Bong lớp đầu tiên → Thành búi sợi 'mì Ý'!", 16, 14, "#DC2626");
    },

    // 14. Thuyền nhỏ 3DBenchy kiểm tra chất lượng máy
    benchy_boat(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const cx = w / 2;
      const bedY = h - 34;
      ctx.fillStyle = "#23262F";
      roundRect(ctx, 74, bedY, w - 148, 10, 4);
      ctx.fill();

      // Reveal boat silhouette layer-by-layer from bottom up
      const revealH = Math.min(118, p * 135);
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, bedY - revealH, w, revealH);
      ctx.clip();

      // Boat hull
      ctx.fillStyle = "#EA580C";
      ctx.beginPath();
      ctx.moveTo(cx - 72, bedY - 40);
      ctx.lineTo(cx + 80, bedY - 44);
      ctx.lineTo(cx + 56, bedY);
      ctx.lineTo(cx - 58, bedY);
      ctx.closePath();
      ctx.fill();

      // Cabin
      roundRect(ctx, cx - 36, bedY - 86, 62, 48, 5);
      ctx.fillStyle = "#F97316";
      ctx.fill();
      // Roof overhang
      roundRect(ctx, cx - 44, bedY - 94, 78, 10, 4);
      ctx.fillStyle = "#C2410C";
      ctx.fill();
      // Chimney
      roundRect(ctx, cx + 4, bedY - 116, 16, 24, 3);
      ctx.fillStyle = "#EA580C";
      ctx.fill();
      // Round porthole + cabin window
      ctx.fillStyle = "#FAF9F5";
      ctx.beginPath();
      ctx.arc(cx + 34, bedY - 22, 7, 0, Math.PI * 2);
      ctx.fill();
      roundRect(ctx, cx - 22, bedY - 76, 34, 24, 5);
      ctx.fill();
      ctx.restore();

      // Scanning inspection ring
      const scanX = cx - 40 + Math.sin(p * Math.PI * 2) * 58;
      const scanY = bedY - Math.min(revealH, 74);
      ctx.strokeStyle = "#0F766E";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(scanX, scanY, 18, 0, Math.PI * 2);
      ctx.stroke();

      drawBadge(ctx, "Con thuyền tí hon thử độ nét máy in 3D", 16, 14, "#181B22");
    },

    // 15. Ứng dụng đời thật: Y tế · Vũ trụ · Xây nhà
    real_world_3d(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const activeIdx = Math.floor(p * 3) % 3;
      const cardW = (w - 84) / 3;
      const cards = [
        { title: "Y học", sub: "Tay giả vừa khít", color: "#0F766E" },
        { title: "Vũ trụ", sub: "Động cơ tên lửa", color: "#2563EB" },
        { title: "Xây dựng", sub: "In nhà bê tông", color: "#EA580C" }
      ];

      cards.forEach((c, i) => {
        const bx = 22 + i * (cardW + 20);
        const by = 52;
        const isActive = i === activeIdx;
        roundRect(ctx, bx, by, cardW, 134, 14);
        ctx.fillStyle = "#FFFFFF";
        ctx.fill();
        ctx.lineWidth = isActive ? 3 : 1.5;
        ctx.strokeStyle = isActive ? c.color : "#D6D3C9";
        ctx.stroke();

        const cx = bx + cardW / 2;
        const cy = by + 56;
        ctx.save();
        if (i === 0) {
          // Heart / medical cross
          ctx.fillStyle = c.color;
          roundRect(ctx, cx - 20, cy - 7, 40, 14, 4);
          ctx.fill();
          roundRect(ctx, cx - 7, cy - 20, 14, 40, 4);
          ctx.fill();
        } else if (i === 1) {
          // Rocket lifting slightly
          const lift = isActive ? Math.sin(p * Math.PI * 6) * 6 : 0;
          ctx.fillStyle = c.color;
          ctx.beginPath();
          ctx.moveTo(cx, cy - 26 - lift);
          ctx.lineTo(cx + 14, cy + 12 - lift);
          ctx.lineTo(cx - 14, cy + 12 - lift);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = "#F97316";
          ctx.beginPath();
          ctx.arc(cx, cy + 18 - lift, 6, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // House layers
          ctx.fillStyle = c.color;
          for (let k = 0; k < 4; k++) {
            roundRect(ctx, cx - 24, cy + 10 - k * 8, 48, 6, 2);
            ctx.fill();
          }
          ctx.beginPath();
          ctx.moveTo(cx, cy - 26);
          ctx.lineTo(cx + 28, cy - 12);
          ctx.lineTo(cx - 28, cy - 12);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();

        ctx.textAlign = "center";
        ctx.fillStyle = "#17191E";
        ctx.font = "800 13px 'Be Vietnam Pro', sans-serif";
        ctx.fillText(c.title, cx, by + 102);
        ctx.fillStyle = "#535966";
        ctx.font = "500 11.5px 'Be Vietnam Pro', sans-serif";
        ctx.fillText(c.sub, cx, by + 120);
        ctx.textAlign = "left";
      });

      drawBadge(ctx, "In 3D đang có mặt ở khắp nơi ngoài đời thật!", 16, 14, "#181B22");
    },

    // 16. Tệp .STL / .3MF gửi sang máy in 3D
    file_stl(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const slide = Math.sin(p * Math.PI);
      // Left file card
      roundRect(ctx, 42, 68, 128, 128, 16);
      ctx.fillStyle = "#FFFFFF";
      ctx.fill();
      ctx.strokeStyle = "#EA580C";
      ctx.lineWidth = 3;
      ctx.stroke();
      // Rotating wireframe hexagon inside file
      ctx.save();
      ctx.translate(106, 132);
      ctx.rotate(p * Math.PI * 2);
      ctx.strokeStyle = "#EA580C";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const rx = Math.cos(a) * 30;
        const ry = Math.sin(a) * 30;
        if (i === 0) ctx.moveTo(rx, ry);
        else ctx.lineTo(rx, ry);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      // Flying data packets from file -> printer
      for (let k = 0; k < 4; k++) {
        const prog = (p + k * 0.25) % 1;
        const px = 180 + prog * 124;
        ctx.beginPath();
        ctx.arc(px, 132 + Math.sin(prog * Math.PI * 2) * 8, 5, 0, Math.PI * 2);
        ctx.fillStyle = "#EA580C";
        ctx.fill();
      }

      // Mini printer right
      roundRect(ctx, 316, 66, 124, 132, 16);
      ctx.fillStyle = "#1F232B";
      ctx.fill();
      roundRect(ctx, 332, 84, 92, 96, 10);
      ctx.fillStyle = "#FAF9F5";
      ctx.fill();
      roundRect(ctx, 348, 152 - slide * 28, 60, 22 + slide * 28, 6);
      ctx.fillStyle = "#EA580C";
      ctx.fill();
      drawBadge(ctx, "Tệp lưới khối 3D gửi thẳng sang máy in", 16, 14, "#181B22");
    },

    // 17. Đầu phun 0,4 mm mảnh như ngòi chì kim 0,5 mm
    nozzle_size(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const drawX = 56 + p * 150;
      const mid = w / 2;
      ctx.strokeStyle = "#D6D3C9";
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(mid, 24);
      ctx.lineTo(mid, h - 24);
      ctx.stroke();
      ctx.setLineDash([]);

      // Left: Pencil drawing ultra-fine line
      drawBadge(ctx, "Ngòi chì kim 0,5 mm", 22, 14, "#2563EB");
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(42, 188);
      ctx.lineTo(drawX, 188);
      ctx.stroke();
      ctx.fillStyle = "#2563EB";
      roundRect(ctx, drawX - 10, 88, 20, 70, 6);
      ctx.fill();
      ctx.fillStyle = "#94A3B8";
      ctx.beginPath();
      ctx.moveTo(drawX - 10, 158);
      ctx.lineTo(drawX + 10, 158);
      ctx.lineTo(drawX, 188);
      ctx.closePath();
      ctx.fill();

      // Right: 0.4mm nozzle drawing matching fine strand
      drawBadge(ctx, "Đầu phun 0,4 mm", mid + 22, 14, "#EA580C");
      const rx = mid + 42 + p * 150;
      ctx.strokeStyle = "#EA580C";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(mid + 42, 188);
      ctx.lineTo(rx, 188);
      ctx.stroke();
      drawNozzle(ctx, rx, 185);
    },

    // 18. Bàn in ấm (phẳng) vs bàn lạnh (cong góc)
    heated_bed(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const mid = w / 2;
      const bedY = h - 46;
      const curl = Math.sin(p * Math.PI) * 26;

      // Left: Cold bed curling corners up
      drawBadge(ctx, "Bàn lạnh: Dễ cong góc!", 18, 14, "#DC2626");
      ctx.fillStyle = "#94A3B8";
      roundRect(ctx, 28, bedY, mid - 56, 12, 4);
      ctx.fill();
      ctx.fillStyle = "#F97316";
      ctx.beginPath();
      ctx.moveTo(52, bedY - curl);
      ctx.quadraticCurveTo(mid / 2, bedY + 2, mid - 52, bedY - curl);
      ctx.lineTo(mid - 58, bedY - 56 - curl * 0.4);
      ctx.lineTo(58, bedY - 56 - curl * 0.4);
      ctx.closePath();
      ctx.fill();

      // Right: Warm heated bed glowing softly -> flat & stuck!
      drawBadge(ctx, "Bàn ấm ~60°C: Bám phẳng lì", mid + 18, 14, "#0F766E");
      ctx.fillStyle = "#1F232B";
      roundRect(ctx, mid + 28, bedY, mid - 56, 12, 4);
      ctx.fill();
      ctx.fillStyle = "#EA580C";
      roundRect(ctx, mid + 42, bedY + 13, mid - 84, 5, 2);
      ctx.fill();
      ctx.fillStyle = "#0D9488";
      roundRect(ctx, mid + 52, bedY - 58, mid - 104, 57, 6);
      ctx.fill();
    },

    // 19. Quạt nhỏ làm mát lớp nhựa vừa phun
    cooling_fan(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const bedY = h - 36;
      ctx.fillStyle = "#1F232B";
      roundRect(ctx, 64, bedY, w - 128, 10, 4);
      ctx.fill();
      roundRect(ctx, 180, bedY - 46, 180, 45, 6);
      ctx.fillStyle = "#EA580C";
      ctx.fill();
      drawNozzle(ctx, 270, bedY - 46);

      // Spinning blue fan on left
      ctx.save();
      ctx.translate(128, 114);
      roundRect(ctx, -38, -38, 76, 76, 14);
      ctx.fillStyle = "#2563EB";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 0, 28, 0, Math.PI * 2);
      ctx.fillStyle = "#EFF6FF";
      ctx.fill();
      ctx.rotate(p * Math.PI * 10);
      ctx.fillStyle = "#3B82F6";
      for (let i = 0; i < 4; i++) {
        ctx.rotate(Math.PI / 2);
        ctx.beginPath();
        ctx.ellipse(0, -14, 6, 12, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Cool breeze particles flowing to freshly extruded point
      for (let i = 0; i < 5; i++) {
        const prog = (p * 2 + i * 0.2) % 1;
        const bx = 166 + prog * 98;
        const by = 132 + prog * 28 + Math.sin(prog * 8) * 5;
        ctx.beginPath();
        ctx.arc(bx, by, 4, 0, Math.PI * 2);
        ctx.fillStyle = "#38BDF8";
        ctx.fill();
      }
      drawBadge(ctx, "Quạt thổi mát giúp lớp nhựa đông cứng ngay!", 16, 14, "#2563EB");
    },

    // 20. 3 trục X, Y, Z (nhấn mạnh trục Z lên xuống như thang máy)
    axes_xyz(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const cx = w / 2;
      const baseY = h - 42;
      const climb = (0.5 - 0.5 * Math.cos(p * Math.PI * 2)) * 96;

      // Isometric plate
      ctx.fillStyle = "#1F232B";
      ctx.beginPath();
      ctx.moveTo(cx, baseY - 34);
      ctx.lineTo(cx + 126, baseY);
      ctx.lineTo(cx, baseY + 34);
      ctx.lineTo(cx - 126, baseY);
      ctx.closePath();
      ctx.fill();

      // X & Y arrows
      ctx.strokeStyle = "#F87171";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx - 94, baseY);
      ctx.lineTo(cx + 94, baseY);
      ctx.stroke();

      // Tall blue Z elevator rail
      ctx.strokeStyle = "#2563EB";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(cx, baseY);
      ctx.lineTo(cx, 54);
      ctx.stroke();
      ctx.fillStyle = "#2563EB";
      ctx.beginPath();
      ctx.moveTo(cx, 44);
      ctx.lineTo(cx - 10, 62);
      ctx.lineTo(cx + 10, 62);
      ctx.closePath();
      ctx.fill();

      // Moving platform climbing along Z
      roundRect(ctx, cx - 54, baseY - 22 - climb, 108, 16, 5);
      ctx.fillStyle = "#EA580C";
      ctx.fill();
      drawBadge(ctx, "Trục Z chạy lên – xuống như thang máy từng tầng!", 16, 14, "#2563EB");
    },

    // 21. 4 cuộn nhựa nhiều màu tự đổi sợi
    multicolor_ams(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const colors = ["#FACC15", "#EA580C", "#1F232B", "#06B6D4"];
      const active = Math.floor(p * 4) % 4;

      colors.forEach((c, idx) => {
        const sx = 46 + idx * 46;
        roundRect(ctx, sx, 58, 34, 62, 7);
        ctx.fillStyle = c;
        ctx.fill();
        ctx.lineWidth = idx === active ? 3.5 : 1;
        ctx.strokeStyle = idx === active ? "#0F766E" : "#94A3B8";
        ctx.stroke();

        // Tube to print head
        ctx.strokeStyle = c;
        ctx.lineWidth = idx === active ? 4.5 : 2;
        ctx.globalAlpha = idx === active ? 1 : 0.35;
        ctx.beginPath();
        ctx.moveTo(sx + 17, 120);
        ctx.bezierCurveTo(sx + 17, 166, 290, 96, 354, 114);
        ctx.stroke();
        ctx.globalAlpha = 1;
      });

      // Print bed + multicolor stripes growing
      const bedY = h - 34;
      ctx.fillStyle = "#1F232B";
      roundRect(ctx, 274, bedY, 164, 10, 4);
      ctx.fill();
      for (let i = 0; i <= active; i++) {
        roundRect(ctx, 310, bedY - (i + 1) * 16, 92, 14, 4);
        ctx.fillStyle = colors[i];
        ctx.fill();
      }
      drawNozzle(ctx, 356, bedY - (active + 1) * 16 - 2);
      drawBadge(ctx, "Tự đổi màu sợi nhựa giống bút bi 4 màu!", 16, 14, "#181B22");
    },

    // 22. Hộp kín chống ẩm bảo vệ sợi nhựa
    dry_box(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      // Airtight dry box center
      roundRect(ctx, 116, 56, 248, 152, 18);
      ctx.fillStyle = "#FFFFFF";
      ctx.fill();
      ctx.strokeStyle = "#0F766E";
      ctx.lineWidth = 4;
      ctx.stroke();
      roundRect(ctx, 116, 56, 248, 22, 10);
      ctx.fillStyle = "#0F766E";
      ctx.fill();

      // Safe spool inside
      ctx.beginPath();
      ctx.arc(208, 142, 46, 0, Math.PI * 2);
      ctx.fillStyle = "#1F232B";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(208, 142, 34, 0, Math.PI * 2);
      ctx.strokeStyle = "#EA580C";
      ctx.lineWidth = 12;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(208, 142, 13, 0, Math.PI * 2);
      ctx.fillStyle = "#FFFFFF";
      ctx.fill();

      // Silica gel pouch inside
      roundRect(ctx, 276, 118, 66, 68, 10);
      ctx.fillStyle = "#FEF3C7";
      ctx.fill();
      ctx.strokeStyle = "#D97706";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Falling moisture drops bouncing safely outside
      [48, 78, 398, 430].forEach((dx, i) => {
        const dy = 48 + ((p * 180 + i * 52) % 160);
        ctx.beginPath();
        ctx.arc(dx, dy, 6, 0, Math.PI * 2);
        ctx.fillStyle = "#38BDF8";
        ctx.fill();
      });
      drawBadge(ctx, "Đóng hộp kín + gói hút ẩm giữ nhựa luôn khô giòn", 16, 14, "#0F766E");
    },

    // 23. 3 hiệu ứng nhựa đặc biệt: Dạ quang · Ánh lụa · Cầu vồng
    special_filaments(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const pulse = 0.5 + 0.5 * Math.sin(p * Math.PI * 4);
      const cw = (w - 76) / 3;
      // 1. Glow in the dark
      roundRect(ctx, 20, 56, cw, 154, 14);
      ctx.fillStyle = "#0F172A";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(20 + cw / 2, 128, 28 + pulse * 10, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(74, 222, 128, 0.28)";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(20 + cw / 2, 128, 20, 0, Math.PI * 2);
      ctx.fillStyle = "#4ADE80";
      ctx.fill();

      // 2. Silky Gold
      const x2 = 38 + cw;
      roundRect(ctx, x2, 56, cw, 154, 14);
      ctx.fillStyle = "#FFFBEB";
      ctx.fill();
      ctx.strokeStyle = "#F59E0B";
      ctx.lineWidth = 2;
      ctx.stroke();
      roundRect(ctx, x2 + cw / 2 - 26, 92, 52, 74, 18);
      ctx.fillStyle = "#F59E0B";
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.6)";
      roundRect(ctx, x2 + cw / 2 - 16 + pulse * 14, 98, 10, 62, 5);
      ctx.fill();

      // 3. Rainbow color shifting
      const x3 = 56 + cw * 2;
      roundRect(ctx, x3, 56, cw, 154, 14);
      ctx.fillStyle = "#FFFFFF";
      ctx.fill();
      ctx.strokeStyle = "#CBD5E1";
      ctx.stroke();
      const hue = Math.round(p * 360);
      ctx.beginPath();
      ctx.arc(x3 + cw / 2, 128, 32, 0, Math.PI * 2);
      ctx.strokeStyle = `hsl(${hue}, 85%, 55%)`;
      ctx.lineWidth = 14;
      ctx.stroke();

      drawBadge(ctx, "Dạ quang · Ánh lụa kim loại · Đổi màu cầu vồng!", 16, 14, "#181B22");
    },

    // 24. Gom nhựa thừa tái chế thành món đồ mới
    recycle_3d(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const flow = (p * 1.4) % 1;
      // Moving scrap piece falling into green bin
      const sx = 54 + flow * 145;
      const sy = 132 - Math.sin(flow * Math.PI) * 34;
      roundRect(ctx, sx, sy, 32, 12, 4);
      ctx.fillStyle = "#F97316";
      ctx.fill();

      // Green recycling bin center
      roundRect(ctx, 196, 86, 88, 114, 12);
      ctx.fillStyle = "#16A34A";
      ctx.fill();
      roundRect(ctx, 186, 74, 108, 16, 6);
      ctx.fillStyle = "#15803D";
      ctx.fill();

      // New colorful recycled coaster popping out right
      const cx = 304 + flow * 92;
      ctx.beginPath();
      ctx.arc(cx, 142, 34, 0, Math.PI * 2);
      ctx.fillStyle = "#FFF7ED";
      ctx.fill();
      ctx.strokeStyle = "#EA580C";
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx - 8, 134, 9, 0, Math.PI * 2);
      ctx.fillStyle = "#38BDF8";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx + 10, 148, 10, 0, Math.PI * 2);
      ctx.fillStyle = "#22C55E";
      ctx.fill();

      drawBadge(ctx, "Phân loại nhựa thừa → Tái chế thành đồ mới xanh sạch", 16, 14, "#15803D");
    },

    // 25. Phóng to gấp đôi -> thể tích gấp 8 lần, thời gian tăng vọt
    scale_time(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const grow = Math.min(1, p * 1.4);
      // Small 1x cube left
      roundRect(ctx, 64, 142, 48, 48, 8);
      ctx.fillStyle = "#0D9488";
      ctx.fill();
      drawBadge(ctx, "1× (Nhanh)", 50, 198, "#0F766E");

      // Arrow
      ctx.fillStyle = "#EA580C";
      ctx.font = "800 22px sans-serif";
      ctx.fillText("×2 →", 136, 172);

      // Growing 2x2x2 cube right (built from 8 small blocks!)
      const blocks = Math.max(1, Math.ceil(grow * 8));
      const coords = [
        [232, 146], [282, 146], [248, 128], [298, 128],
        [232, 96], [282, 96], [248, 78], [298, 78]
      ];
      for (let i = 0; i < blocks; i++) {
        const [bx, by] = coords[i];
        roundRect(ctx, bx, by, 46, 46, 6);
        ctx.fillStyle = i % 2 === 0 ? "#EA580C" : "#FB923C";
        ctx.fill();
        ctx.strokeStyle = "#FFFFFF";
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      drawBadge(ctx, `To gấp đôi = ${blocks}/8 khối nhỏ!`, 216, 198, "#EA580C");
      drawBadge(ctx, "Phóng to gấp 2 cạnh → Tốn nhựa & thời gian gấp ~8 lần!", 16, 14, "#181B22");
    },

    // 26. Máy in nhựa lỏng UV (Resin) siêu sắc nét
    resin_uv(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const lift = p * 54;
      // UV base
      roundRect(ctx, 130, 174, 220, 40, 10);
      ctx.fillStyle = "#1E1B4B";
      ctx.fill();
      // Glowing purple UV light beam
      ctx.fillStyle = "rgba(139, 92, 246, 0.25)";
      ctx.beginPath();
      ctx.moveTo(168, 174);
      ctx.lineTo(312, 174);
      ctx.lineTo(286, 78);
      ctx.lineTo(194, 78);
      ctx.closePath();
      ctx.fill();
      // Liquid resin tray
      roundRect(ctx, 150, 156, 180, 22, 6);
      ctx.fillStyle = "#7C3AED";
      ctx.fill();
      // Rising platform + smooth glossy figurine
      ctx.fillStyle = "#64748B";
      ctx.fillRect(234, 44, 12, 62 - lift * 0.4);
      roundRect(ctx, 190, 96 - lift * 0.4, 100, 10, 4);
      ctx.fillStyle = "#334155";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(240, 136 - lift * 0.4, 26, 0, Math.PI * 2);
      ctx.fillStyle = "#C4B5FD";
      ctx.fill();
      ctx.strokeStyle = "#6D28D9";
      ctx.lineWidth = 3;
      ctx.stroke();

      drawBadge(ctx, "Ánh sáng tím UV đóng rắn nhựa lỏng siêu sắc nét", 16, 14, "#6D28D9");
    },

    // 27. Ghép khối hình học đơn giản trên Tinkercad
    tinkercad_cad(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const drop = Math.min(1, p * 1.5);
      // Blue workplane
      ctx.fillStyle = "#DBEAFE";
      ctx.strokeStyle = "#60A5FA";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(240, 114);
      ctx.lineTo(410, 164);
      ctx.lineTo(240, 214);
      ctx.lineTo(70, 164);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Base orange keychain plate
      roundRect(ctx, 154, 138, 130, 42, 12);
      ctx.fillStyle = "#EA580C";
      ctx.fill();
      // Cylinder dropping smoothly onto keychain
      const cy = 62 + drop * 66;
      roundRect(ctx, 250, cy, 52, 46, 10);
      ctx.fillStyle = "#10B981";
      ctx.fill();

      drawBadge(ctx, "Kéo thả khối vuông, trụ, chữ trên web miễn phí Tinkercad", 16, 14, "#2563EB");
    },

    // 28. Print-in-place: Các đốt khớp lồng vào nhau lắc lư mềm mại
    print_in_place(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const bedY = h - 38;
      ctx.fillStyle = "#1F232B";
      roundRect(ctx, 48, bedY, w - 96, 10, 4);
      ctx.fill();

      for (let i = 0; i < 6; i++) {
        const wave = Math.sin(p * Math.PI * 4 + i * 0.9) * 14;
        const cx = 86 + i * 62;
        const cy = 128 + wave;
        ctx.strokeStyle = i % 2 === 0 ? "#EA580C" : "#0D9488";
        ctx.lineWidth = 12;
        roundRect(ctx, cx - 28, cy - 20, 56, 40, 18);
        ctx.stroke();
      }
      drawBadge(ctx, "Các khớp lồng nhau có khe hở nhỏ — In xong cử động ngay!", 16, 14, "#0F766E");
    },

    // 29. Bàn rung lắc gây gợn sóng vs bàn chắc chắn
    table_wobble(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const mid = w / 2;
      const shake = Math.sin(p * Math.PI * 16) * 5;

      // Left wobbling table + rippled layers
      drawBadge(ctx, "Bàn rung: Bị gợn sóng!", 18, 14, "#DC2626");
      ctx.save();
      ctx.translate(shake, 0);
      roundRect(ctx, 32, h - 46, mid - 64, 12, 4);
      ctx.fillStyle = "#B45309";
      ctx.fill();
      for (let i = 0; i < 9; i++) {
        const jitter = Math.sin(i * 1.7) * 8;
        roundRect(ctx, 74 + jitter, h - 58 - i * 12, 92, 10, 3);
        ctx.fillStyle = "#F97316";
        ctx.fill();
      }
      ctx.restore();

      // Right sturdy table + super straight neat layers
      drawBadge(ctx, "Bàn chắc: Nét thẳng đẹp", mid + 18, 14, "#0F766E");
      roundRect(ctx, mid + 32, h - 46, mid - 64, 14, 4);
      ctx.fillStyle = "#334155";
      ctx.fill();
      for (let i = 0; i < 9; i++) {
        roundRect(ctx, mid + 74, h - 58 - i * 12, 92, 10, 3);
        ctx.fillStyle = "#0D9488";
        ctx.fill();
      }
    },

    // 30. Uốn nhẹ tấm lót từ tính cho mẫu tự bật lên
    flex_plate(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const flex = Math.sin(p * Math.PI);
      const popY = flex * 46;

      // Curved magnetic flex plate
      ctx.strokeStyle = "#1F232B";
      ctx.lineWidth = 12;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(86, 174 - flex * 28);
      ctx.quadraticCurveTo(w / 2, 174 + flex * 22, w - 86, 174 - flex * 28);
      ctx.stroke();

      // Orange print popping off smoothly upward
      roundRect(ctx, w / 2 - 54, 114 - popY, 108, 52, 10);
      ctx.fillStyle = "#EA580C";
      ctx.fill();

      drawBadge(ctx, "Uốn nhẹ tấm lót dẻo giống khay đá — Mẫu tự bật ra!", 16, 14, "#0F766E");
    },

    // 31. Máy in 3D sô-cô-la ăn được!
    chocolate_3d(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const cx = w / 2;
      // White plate
      ctx.beginPath();
      ctx.ellipse(cx, 194, 134, 24, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#FFFFFF";
      ctx.fill();
      ctx.strokeStyle = "#CBD5E1";
      ctx.lineWidth = 3;
      ctx.stroke();

      const layers = Math.max(1, Math.min(6, Math.ceil(p * 7)));
      for (let i = 0; i < layers; i++) {
        ctx.beginPath();
        ctx.ellipse(cx, 184 - i * 13, 66 - i * 8, 12, 0, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? "#78350F" : "#92400E";
        ctx.fill();
      }
      // Syringe nozzle above top chocolate layer
      const nx = cx + Math.sin(p * Math.PI * 10) * (54 - layers * 6);
      const ny = 184 - layers * 13;
      roundRect(ctx, nx - 14, ny - 64, 28, 48, 6);
      ctx.fillStyle = "#E2E8F0";
      ctx.fill();
      ctx.fillStyle = "#78350F";
      ctx.fillRect(nx - 8, ny - 54, 16, 30);
      ctx.fillRect(nx - 3, ny - 16, 6, 16);

      drawBadge(ctx, "In 3D thực phẩm: Bơm sô-cô-la từng tầng ăn được!", 16, 14, "#78350F");
    },

    // 32. Viền Brim giữ tháp cao đứng vững
    brim_base(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const bedY = h - 36;
      ctx.fillStyle = "#1F232B";
      roundRect(ctx, 50, bedY, w - 100, 10, 4);
      ctx.fill();

      // Left tall tower tipping over
      const tip = Math.min(0.42, p * 0.65);
      ctx.save();
      ctx.translate(140, bedY);
      ctx.rotate(tip);
      roundRect(ctx, -14, -124, 28, 124, 5);
      ctx.fillStyle = "#94A3B8";
      ctx.fill();
      ctx.restore();

      // Right tall tower standing firm with wide glowing Brim collar
      ctx.beginPath();
      ctx.ellipse(340, bedY - 2, 74, 10, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#FDBA74";
      ctx.fill();
      ctx.strokeStyle = "#EA580C";
      ctx.lineWidth = 3;
      ctx.stroke();
      roundRect(ctx, 326, bedY - 126, 28, 124, 5);
      ctx.fillStyle = "#EA580C";
      ctx.fill();

      drawBadge(ctx, "Viền Brim mở rộng chân đế giúp mẫu cao đứng cực vững", 16, 14, "#EA580C");
    },

    // 33. Bút 3D vẽ tự do vs Máy in 3D chính xác
    pen_vs_printer(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const mid = w / 2;
      ctx.strokeStyle = "#D6D3C9";
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(mid, 24);
      ctx.lineTo(mid, h - 24);
      ctx.stroke();
      ctx.setLineDash([]);

      // Left: 3D pen drawing wavy freehand loop
      drawBadge(ctx, "Bút 3D: Tay vẽ tự do", 18, 14, "#2563EB");
      ctx.strokeStyle = "#EA580C";
      ctx.lineWidth = 5;
      ctx.beginPath();
      const steps = Math.max(2, Math.floor(p * 40));
      let px = 44;
      let py = 148;
      for (let i = 0; i < steps; i++) {
        const t = i / 40;
        px = 44 + t * 150;
        py = 148 + Math.sin(t * Math.PI * 4) * 32;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      // Pen tip
      roundRect(ctx, px - 6, py - 52, 16, 44, 6);
      ctx.fillStyle = "#2563EB";
      ctx.fill();

      // Right: Automated printer rotating crisp gear
      drawBadge(ctx, "Máy in 3D: Máy tính tự vẽ", mid + 18, 14, "#0F766E");
      ctx.save();
      ctx.translate(mid + mid / 2, 136);
      ctx.rotate(p * Math.PI * 2);
      ctx.beginPath();
      ctx.arc(0, 0, 42, 0, Math.PI * 2);
      ctx.fillStyle = "#0D9488";
      ctx.fill();
      for (let k = 0; k < 6; k++) {
        ctx.rotate(Math.PI / 3);
        roundRect(ctx, -8, -52, 16, 16, 3);
        ctx.fillStyle = "#0F766E";
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(0, 0, 16, 0, Math.PI * 2);
      ctx.fillStyle = "#FAF9F5";
      ctx.fill();
      ctx.restore();
    },

    // 34. Máy quét 3D chiếu tia xanh sao chép vật thật sang iPad
    scanner_3d(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const sweepY = 82 + Math.sin(p * Math.PI * 4) * 44;
      // Real orange vase left
      roundRect(ctx, 76, 94, 64, 102, 24);
      ctx.fillStyle = "#EA580C";
      ctx.fill();
      // Scanning laser triangle
      ctx.fillStyle = "rgba(56, 189, 248, 0.28)";
      ctx.beginPath();
      ctx.moveTo(232, 134);
      ctx.lineTo(140, 86);
      ctx.lineTo(140, 196);
      ctx.closePath();
      ctx.fill();
      // Moving horizontal scan line
      ctx.strokeStyle = "#0EA5E9";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(232, 134);
      ctx.lineTo(76, sweepY + 42);
      ctx.stroke();

      // Scanner center
      roundRect(ctx, 224, 108, 26, 54, 8);
      ctx.fillStyle = "#1F232B";
      ctx.fill();

      // iPad screen right building 3D wireframe copy
      roundRect(ctx, 294, 72, 146, 132, 14);
      ctx.fillStyle = "#0F172A";
      ctx.fill();
      roundRect(ctx, 336, 94, 62, 90, 20);
      ctx.strokeStyle = "#22D3EE";
      ctx.lineWidth = 3;
      ctx.stroke();

      drawBadge(ctx, "Máy quét 3D sao chép nguyên hình khối vào iPad/máy tính", 16, 14, "#0284C7");
    },

    // 35. Đồ dùng học tập tiện ích in 3D
    desk_gadgets(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const bob = Math.sin(p * Math.PI * 4) * 5;
      const items = [
        { label: "Giá đỡ máy", color: "#EA580C", x: 90 },
        { label: "Hộp đựng bút", color: "#0D9488", x: 240 },
        { label: "Móc tai nghe", color: "#2563EB", x: 390 }
      ];
      items.forEach((it, idx) => {
        const yOff = idx === Math.floor(p * 3) % 3 ? -8 + bob : 0;
        roundRect(ctx, it.x - 54, 78 + yOff, 108, 104, 14);
        ctx.fillStyle = "#FFFFFF";
        ctx.fill();
        ctx.strokeStyle = it.color;
        ctx.lineWidth = 3;
        ctx.stroke();
        roundRect(ctx, it.x - 24, 96 + yOff, 48, 44, 10);
        ctx.fillStyle = it.color;
        ctx.fill();
        ctx.fillStyle = "#17191E";
        ctx.font = "700 12px 'Be Vietnam Pro', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(it.label, it.x, 166 + yOff);
        ctx.textAlign = "left";
      });
      drawBadge(ctx, "Tự in đồ dùng góc học tập & sửa chi tiết bị gãy!", 16, 14, "#181B22");
    },

    // 36. Nhựa PETG bền ngoài nắng mưa (cùng họ chai nước PET)
    petg_outdoor(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      // Sun pulsing left
      ctx.beginPath();
      ctx.arc(82, 86, 26 + Math.sin(p * Math.PI * 4) * 3, 0, Math.PI * 2);
      ctx.fillStyle = "#FACC15";
      ctx.fill();

      // Falling raindrops right
      for (let i = 0; i < 4; i++) {
        const rx = 356 + i * 24;
        const ry = 66 + ((p * 140 + i * 35) % 120);
        ctx.beginPath();
        ctx.arc(rx, ry, 5, 0, Math.PI * 2);
        ctx.fillStyle = "#38BDF8";
        ctx.fill();
      }

      // Glossy teal PETG pot center with growing green leaves
      ctx.fillStyle = "#0D9488";
      ctx.beginPath();
      ctx.moveTo(192, 134);
      ctx.lineTo(288, 134);
      ctx.lineTo(272, 206);
      ctx.lineTo(208, 206);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#22C55E";
      ctx.beginPath();
      ctx.ellipse(226, 114, 24, 12, -0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(256, 112, 24, 12, 0.5, 0, Math.PI * 2);
      ctx.fill();

      drawBadge(ctx, "Nhựa PETG chịu nước & nắng — cùng họ vỏ chai nước PET!", 16, 14, "#0F766E");
    },

    // 37. Mô hình học STEM (Bánh răng ăn khớp xoay đều)
    stem_models(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const angle = p * Math.PI * 2;
      // Big gear left
      ctx.save();
      ctx.translate(184, 138);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.arc(0, 0, 52, 0, Math.PI * 2);
      ctx.fillStyle = "#0D9488";
      ctx.fill();
      for (let i = 0; i < 8; i++) {
        ctx.rotate(Math.PI / 4);
        roundRect(ctx, -8, -64, 16, 18, 3);
        ctx.fillStyle = "#0F766E";
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(0, 0, 18, 0, Math.PI * 2);
      ctx.fillStyle = "#FAF9F5";
      ctx.fill();
      ctx.restore();

      // Smaller gear right spinning faster in opposite direction!
      ctx.save();
      ctx.translate(292, 118);
      ctx.rotate(-angle * 1.5);
      ctx.beginPath();
      ctx.arc(0, 0, 34, 0, Math.PI * 2);
      ctx.fillStyle = "#EA580C";
      ctx.fill();
      for (let i = 0; i < 6; i++) {
        ctx.rotate(Math.PI / 3);
        roundRect(ctx, -7, -45, 14, 16, 3);
        ctx.fillStyle = "#C2410C";
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(0, 0, 12, 0, Math.PI * 2);
      ctx.fillStyle = "#FAF9F5";
      ctx.fill();
      ctx.restore();

      drawBadge(ctx, "Học STEM sinh động: Cầm tận tay bánh răng, tế bào, núi lửa!", 16, 14, "#181B22");
    },

    // 38. Độ cao đầu phun: Quá xa (rơi rời) vs Vừa khít (bám phẳng)
    z_offset(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const mid = w / 2;
      const bedY = h - 34;

      // Left: Nozzle too high dropping rolling beads
      drawBadge(ctx, "Quá cao: Nhựa rơi rời!", 18, 14, "#DC2626");
      ctx.fillStyle = "#1F232B";
      roundRect(ctx, 24, bedY, mid - 48, 10, 4);
      ctx.fill();
      const lx = 48 + p * 140;
      drawNozzle(ctx, lx, 112);
      for (let x = 52; x < lx; x += 22) {
        ctx.beginPath();
        ctx.arc(x, bedY - 7, 6, 0, Math.PI * 2);
        ctx.fillStyle = "#EA580C";
        ctx.fill();
      }

      // Right: Just right paper-thin gap pressing flat clean line
      drawBadge(ctx, "Sát cỡ tờ giấy: Bám siêu đẹp!", mid + 18, 14, "#0F766E");
      ctx.fillStyle = "#1F232B";
      roundRect(ctx, mid + 24, bedY, mid - 48, 10, 4);
      ctx.fill();
      const rx = mid + 48 + p * 140;
      roundRect(ctx, mid + 44, bedY - 8, Math.max(8, rx - (mid + 44)), 8, 4);
      ctx.fillStyle = "#0F766E";
      ctx.fill();
      drawNozzle(ctx, rx, bedY - 9);
    },

    // 39. Kỹ thuật bắc cầu (Bridging) + quạt làm mát hết công suất
    bridging_cool(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const bedY = h - 32;
      ctx.fillStyle = "#1F232B";
      roundRect(ctx, 50, bedY, w - 100, 10, 4);
      ctx.fill();

      // Two pillars
      roundRect(ctx, 96, 116, 52, bedY - 116, 6);
      ctx.fillStyle = "#EA580C";
      ctx.fill();
      roundRect(ctx, 332, 116, 52, bedY - 116, 6);
      ctx.fillStyle = "#EA580C";
      ctx.fill();

      // Nozzle pulling taut straight bridge across gap
      const bridgeX = 148 + Math.min(1, p * 1.2) * 184;
      roundRect(ctx, 142, 116, Math.max(8, bridgeX - 142), 10, 4);
      ctx.fillStyle = "#0D9488";
      ctx.fill();
      drawNozzle(ctx, bridgeX, 115);

      // Strong cool blue airflow freezing the bridge straight
      ctx.strokeStyle = "#38BDF8";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(bridgeX - 32, 92);
      ctx.lineTo(bridgeX - 6, 114);
      ctx.moveTo(bridgeX + 32, 92);
      ctx.lineTo(bridgeX + 6, 114);
      ctx.stroke();

      drawBadge(ctx, "Bắc cầu trên không: Quạt thổi mạnh để sợi cứng thẳng ngay!", 16, 14, "#0F766E");
    },

    // 40. Nhà máy thu nhỏ trên bàn học (xoay vòng các sản phẩm khác nhau)
    mini_factory(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const phase = Math.floor(p * 4) % 4;
      const items = ["Tên lửa", "Bánh răng", "Móc khóa", "Robot mini"];
      const colors = ["#2563EB", "#0D9488", "#EA580C", "#D97706"];

      // Mini desktop printer center
      roundRect(ctx, w / 2 - 74, 60, 148, 148, 16);
      ctx.fillStyle = "#1F232B";
      ctx.fill();
      roundRect(ctx, w / 2 - 58, 78, 116, 108, 10);
      ctx.fillStyle = "#FAF9F5";
      ctx.fill();
      roundRect(ctx, w / 2 - 50, 170, 100, 10, 4);
      ctx.fillStyle = "#334155";
      ctx.fill();

      // Morphing product inside printer
      const pop = 0.8 + 0.2 * Math.sin(p * Math.PI * 8);
      ctx.save();
      ctx.translate(w / 2, 134);
      ctx.scale(pop, pop);
      ctx.fillStyle = colors[phase];
      if (phase === 0) {
        ctx.beginPath();
        ctx.moveTo(0, -30);
        ctx.lineTo(22, 24);
        ctx.lineTo(-22, 24);
        ctx.closePath();
        ctx.fill();
      } else if (phase === 1) {
        ctx.beginPath();
        ctx.arc(0, 0, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(0, 0, 10, 0, Math.PI * 2);
        ctx.fillStyle = "#FAF9F5";
        ctx.fill();
      } else if (phase === 2) {
        roundRect(ctx, -28, -16, 56, 32, 14);
        ctx.fill();
      } else {
        roundRect(ctx, -24, -22, 48, 44, 10);
        ctx.fill();
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(-9, -4, 5, 0, Math.PI * 2);
        ctx.arc(9, -4, 5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      drawBadge(ctx, `1 chiếc máy nhỏ · Đổi bản vẽ → In ngay: ${items[phase]}!`, 16, 14, colors[phase]);
    },

    // ===== Cảnh mô phỏng cho câu 41–100 =====

    // 43. So sánh độ to của sợi nhựa và que tăm
    filament_size(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const close = clamp01(p * 2.2);
      const rows = [
        { y: 98, t: 20, c: "#D6B98C", label: "Que tăm: khoảng 2 mm" },
        { y: 178, t: 17.5, c: "#EA580C", label: "Sợi nhựa in 3D: ? mm" }
      ];
      rows.forEach((r) => {
        fillBox(ctx, 30, r.y - r.t / 2, 250, r.t, r.t / 2, r.c);
        const gap = r.t / 2 + (1 - close) * 18;
        fillBox(ctx, 210, r.y - gap - 9, 34, 9, 2, "#475569");
        fillBox(ctx, 210, r.y + gap, 34, 9, 2, "#475569");
        drawText(ctx, r.label, 300, r.y, 13, "#334155", "left");
      });
      drawBadge(ctx, "Kẹp thước đo để so sánh độ to (đã phóng to 10 lần)", 16, 14);
    },

    // 44. Gửi file từ máy tính sang máy in
    send_file(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      fillBox(ctx, 34, 92, 116, 78, 8, "#1F232B");
      fillBox(ctx, 41, 99, 102, 64, 4, "#DBEAFE");
      fillBox(ctx, 22, 172, 140, 9, 4, "#64748B");
      fillBox(ctx, 340, 72, 108, 118, 12, "#1F232B");
      fillBox(ctx, 351, 86, 86, 84, 8, "#FAF9F5");
      fillBox(ctx, 358, 156, 72, 8, 3, "#334155");
      const t = (p * 2) % 1;
      const wifi = p < 0.5;
      const x = 160 + t * 172;
      const y = wifi ? 116 - Math.sin(t * Math.PI) * 42 : 166;
      if (!wifi) drawPath(ctx, [[162, 176], [338, 176]], "#CBD5E1", 4);
      fillBox(ctx, x - 13, y - 17, 26, 32, 4, wifi ? "#2563EB" : "#EA580C");
      drawText(ctx, wifi ? "3D" : "USB", x, y, wifi ? 11 : 10, "#FFFFFF");
      const done = clamp01((t - 0.8) * 5);
      if (done > 0) drawPoly(ctx, [[394, 150 - done * 34], [416, 155], [372, 155]], "#EA580C");
      drawBadge(ctx, wifi ? "Cách 1: gửi không dây" : "Cách 2: cắm thiết bị lưu trữ", 16, 14, wifi ? "#2563EB" : "#C2410C");
    },

    // 45. Hơi nhựa bay ra cửa sổ
    vent_air(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      fillBox(ctx, 330, 54, 122, 132, 6, "#94A3B8");
      fillBox(ctx, 338, 62, 106, 116, 4, "#BAE6FD");
      drawPath(ctx, [[391, 62], [391, 178]], "#94A3B8", 5);
      drawDot(ctx, 424, 84, 11, "#FACC15");
      fillBox(ctx, 46, 128, 104, 82, 10, "#1F232B");
      fillBox(ctx, 57, 140, 82, 56, 6, "#FAF9F5");
      fillBox(ctx, 82, 168, 32, 24, 4, "#EA580C");
      for (let i = 0; i < 9; i++) {
        const t = (p * 1.6 + i / 9) % 1;
        ctx.globalAlpha = 0.55 * (1 - t * 0.6);
        drawDot(ctx, 98 + t * 300, 124 - Math.sin(t * Math.PI) * 46 + Math.sin(i * 2 + t * 9) * 7, 6 + t * 7, "#94A3B8");
      }
      ctx.globalAlpha = 1;
      drawArrow(ctx, 214, 118, 304, 118, "#0EA5E9", 5);
      drawBadge(ctx, "Phòng thoáng: hơi nhựa nóng bay ra ngoài", 16, 14, "#0F766E");
    },

    // 46. Máy bốc khói: giữ khoảng cách và ngắt điện
    stop_unplug(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      fillBox(ctx, 60, 112, 116, 98, 12, "#1F232B");
      fillBox(ctx, 72, 126, 92, 66, 6, "#FAF9F5");
      const off = clamp01((p - 0.45) * 4);
      for (let i = 0; i < 6; i++) {
        const t = (p * 2 + i / 6) % 1;
        ctx.globalAlpha = (1 - t) * (1 - off * 0.9) * 0.8;
        drawDot(ctx, 118 + Math.sin(i + t * 7) * 15, 108 - t * 62, 8 + t * 12, "#64748B");
      }
      ctx.globalAlpha = 1;
      const px = 330 - off * 46;
      drawPath(ctx, [[176, 186], [236, 200], [px - 22, 150]], "#334155", 5);
      fillBox(ctx, px - 24, 134, 36, 32, 7, "#EA580C");
      fillBox(ctx, px + 12, 141, 14, 5, 1, "#475569");
      fillBox(ctx, px + 12, 154, 14, 5, 1, "#475569");
      fillBox(ctx, 356, 112, 62, 76, 10, "#E2E8F0");
      drawDot(ctx, 376, 144, 4, "#334155");
      drawDot(ctx, 376, 157, 4, "#334155");
      drawBadge(ctx, off < 0.5 ? "Nguy hiểm! Không chạm vào máy" : "Người lớn ngắt điện, khói tan dần", 16, 14, off < 0.5 ? "#DC2626" : "#0F766E");
    },

    // 47 & 65. Động cơ quay từng nấc, kéo dây đai
    belt_drive(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const steps = 24;
      const raw = (0.5 - 0.5 * Math.cos(p * Math.PI * 2)) * steps;
      const s = Math.floor(raw) / steps;
      const ang = s * Math.PI * 4;
      drawPath(ctx, [[96, 100], [384, 100]], "#1F232B", 6, [6, 4]);
      drawPath(ctx, [[96, 160], [384, 160]], "#1F232B", 6, [6, 4]);
      fillBox(ctx, 52, 86, 88, 88, 12, "#CBD5E1");
      drawGear(ctx, 96, 130, 27, ang, "#2563EB");
      drawGear(ctx, 384, 130, 27, ang, "#0D9488");
      const x = 160 + s * 150;
      fillBox(ctx, x, 84, 52, 34, 8, "#EA580C");
      drawPoly(ctx, [[x + 18, 118], [x + 34, 118], [x + 28, 132], [x + 24, 132]], "#D97706");
      drawText(ctx, `Nấc ${Math.floor(raw)}`, 96, 194, 13, "#1D4ED8");
      drawBadge(ctx, "Động cơ quay từng nấc nhỏ, kéo dây đai chạy", 16, 14, "#2563EB");
    },

    // 51. Thước đo chiều dài món đồ
    ruler_mm(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      fillBox(ctx, 34, 150, 412, 54, 8, "#FDE68A");
      for (let i = 0; i <= 40; i++) {
        const big = i % 10 === 0;
        drawPath(ctx, [[48 + i * 9.6, 150], [48 + i * 9.6, big ? 172 : i % 5 === 0 ? 166 : 161]], "#92400E", big ? 2.2 : 1.2);
        if (big) drawText(ctx, String(i / 10), 48 + i * 9.6, 186, 13, "#92400E");
      }
      const n = Math.round(clamp01(p * 1.4) * 25);
      fillBox(ctx, 48, 100, Math.max(6, n * 9.6), 46, 5, "#EA580C");
      drawText(ctx, `${n} vạch nhỏ`, 60 + n * 9.6, 122, 15, "#C2410C", "left");
      drawBadge(ctx, "Đếm từng vạch nhỏ nhất trên cây thước", 16, 14, "#B45309");
    },

    // 52. So chiều dài đồ vật với cạnh bàn in
    bed_fit(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const k = 3.1;
      fillBox(ctx, 34, 56, 22 * k + 6, 158, 6, "#1F232B");
      drawPath(ctx, [[34 + 22 * k + 6, 50], [34 + 22 * k + 6, 220]], "#DC2626", 2, [6, 5]);
      drawText(ctx, "Cạnh bàn in: 22 cm", 114, 212, 11.5, "#DC2626", "left");
      const items = [["Hộp bút 20 cm", 20, "#0D9488"], ["Thước 50 cm", 50, "#D97706"], ["Cây chổi 100 cm", 100, "#7C3AED"], ["Mặt bàn 120 cm", 120, "#64748B"]];
      items.forEach(([name, len, c], i) => {
        const t = clamp01(p * 5.5 - i);
        const y = 68 + i * 34;
        fillBox(ctx, 37, y, Math.max(4, len * k * t), 18, 5, c);
        if (t > 0.6) drawText(ctx, name, len > 60 ? 48 : 46 + len * k, y + 9, 11.5, len > 60 ? "#FFFFFF" : c, "left");
      });
      drawBadge(ctx, "Vật nào không vượt qua vạch đỏ?", 16, 14);
    },

    // 59. Chà nhám làm mịn bề mặt
    sanding(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const smooth = clamp01(p * 1.25);
      const base = 150;
      const pts = [[70, 206], [70, base]];
      for (let x = 70; x <= 410; x += 10) {
        const amp = 9 * (1 - smooth);
        pts.push([x, base - ((x / 10) % 2 === 0 ? amp : 0)]);
      }
      pts.push([410, 206]);
      drawPoly(ctx, pts, smooth > 0.95 ? "#0EA5E9" : "#F97316");
      const x = 240 + Math.sin(p * Math.PI * 14) * 120;
      if (smooth < 1) {
        fillBox(ctx, x - 40, base - 44, 80, 26, 6, "#B45309");
        fillBox(ctx, x - 40, base - 20, 80, 8, 2, "#78350F");
        for (let i = 0; i < 5; i++) drawDot(ctx, x - 34 + i * 17, base - 4 + ((p * 90 + i * 7) % 22), 2, "#FDBA74");
      }
      drawBadge(ctx, smooth < 1 ? "Chà nhẹ: các gợn vân mòn dần" : "Mịn rồi! Giờ tô màu được", 16, 14, "#B45309");
    },

    // 60. Khối trụ rỗng khoét lỗ
    hole_tool(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const drop = clamp01(p * 2.4);
      const cut = p > 0.62;
      fillBox(ctx, 120, 112, 240, 86, 34, "#EA580C");
      drawText(ctx, "TÊN EM", 272, 155, 26, "#FFF7ED");
      const y = 54 + drop * 101;
      if (cut) {
        drawDot(ctx, 168, 155, 20, "#C2410C");
        drawDot(ctx, 168, 157, 18, "#FAF9F5");
      } else {
        ctx.globalAlpha = 0.75;
        drawDot(ctx, 168, y, 20, "#CBD5E1");
        ctx.globalAlpha = 1;
        for (let i = -1; i <= 1; i++) drawPath(ctx, [[168 + i * 10 - 7, y + 9], [168 + i * 10 + 7, y - 9]], "#64748B", 2);
      }
      drawBadge(ctx, cut ? "Bước 2: gộp hai khối lại, xem kết quả!" : "Bước 1: đặt khối trụ kẻ sọc lên móc khóa", 16, 14, cut ? "#0F766E" : "#475569");
    },

    // 61 & 99. Đầu phun chạy theo từng dòng lệnh tọa độ
    gcode_path(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const ox = 236;
      const oy = 208;
      const k = 3;
      const route = [[10, 10], [60, 10], [60, 40], [35, 40], [10, 25], [10, 10]];
      fillBox(ctx, 18, 50, 168, 170, 10, "#1F232B");
      const prog = clamp01(p * 1.08) * (route.length - 1);
      const seg = Math.min(route.length - 2, Math.floor(prog));
      const t = prog - seg;
      route.slice(1).forEach(([x, y], i) => {
        if (i === seg) fillBox(ctx, 24, 62 + i * 30, 156, 24, 5, "#EA580C");
        drawText(ctx, `X${x} Y${y}`, 40, 74 + i * 30, 15, i === seg ? "#FFFFFF" : "#94A3B8", "left");
      });
      drawArrow(ctx, ox, oy, 462, oy, "#DC2626", 3);
      drawArrow(ctx, ox, oy, ox, 54, "#0D9488", 3);
      drawText(ctx, "X", 456, oy + 14, 13, "#DC2626");
      drawText(ctx, "Y", ox - 14, 60, 13, "#0D9488");
      const P = ([x, y]) => [ox + x * k, oy - y * k];
      const cur = [route[seg][0] + (route[seg + 1][0] - route[seg][0]) * t, route[seg][1] + (route[seg + 1][1] - route[seg][1]) * t];
      drawPath(ctx, [...route.slice(0, seg + 1), cur].map(P), "#F97316", 6);
      const [nx, ny] = P(cur);
      drawDot(ctx, nx, ny, 8, "#1F232B");
      drawDot(ctx, nx, ny, 4, "#FACC15");
      drawBadge(ctx, "Máy đọc từng dòng và đi tới đúng tọa độ", 16, 14);
    },

    // 62 & 63. Ruột thưa → ruột đặc
    infill_percent(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      [10, 20, 50].forEach((pct, i) => {
        const x = 40 + i * 142;
        const t = clamp01(p * 3.8 - i);
        fillBox(ctx, x, 66, 116, 116, 8, "#EA580C");
        fillBox(ctx, x + 9, 75, 98, 98, 3, "#FFF7ED");
        const n = [2, 4, 9][i];
        for (let k = 1; k <= n; k++) {
          const o = (98 / (n + 1)) * k;
          drawPath(ctx, [[x + 9 + o, 75], [x + 9 + o, 75 + 98 * t]], "#FB923C", 3.4);
          drawPath(ctx, [[x + 9, 75 + o], [x + 9 + 98 * t, 75 + o]], "#FB923C", 3.4);
        }
        drawText(ctx, `${pct}%`, x + 58, 204, 17, "#C2410C");
      });
      drawBadge(ctx, "Cắt đôi để nhìn phần ruột bên trong", 16, 14, "#C2410C");
    },

    // 64. Bánh răng kẹp và đẩy sợi nhựa
    extruder_gear(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      fillBox(ctx, 233, 40, 14, 142, 3, "#EA580C");
      for (let i = 0; i < 8; i++) {
        const y = 44 + ((i * 18 + p * 144) % 136);
        drawPath(ctx, [[235, y], [245, y]], "#7C2D12", 2);
      }
      drawGear(ctx, 196, 110, 33, p * Math.PI * 4, "#475569");
      drawGear(ctx, 284, 110, 33, -p * Math.PI * 4, "#64748B");
      fillBox(ctx, 212, 168, 56, 18, 4, "#1F232B");
      drawPoly(ctx, [[226, 186], [254, 186], [244, 202], [236, 202]], "#D97706");
      drawPath(ctx, [[240, 203], [240, 216]], "#FB923C", 5);
      drawArrow(ctx, 356, 70, 356, 160, "#0D9488", 6);
      drawText(ctx, "đẩy xuống", 372, 116, 13, "#0F766E", "left");
      drawBadge(ctx, "Hai bánh răng cắn vào sợi nhựa rồi quay đều", 16, 14);
    },

    // 66. Giữ nhiệt độ quanh mức đã cài
    thermo_sensor(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const temp = (t) => (t < 0.35 ? 25 + (t / 0.35) * 180 : 200 + Math.sin((t - 0.35) * 40) * 7 * (1 - (t - 0.35)));
      const X = (t) => 60 + t * 280;
      const Y = (v) => 206 - (v / 230) * 142;
      drawPath(ctx, [[60, 60], [60, 206], [344, 206]], "#64748B", 2.5);
      drawPath(ctx, [[60, Y(200)], [344, Y(200)]], "#0D9488", 2, [6, 5]);
      drawText(ctx, "mức đã cài", 300, Y(200) - 13, 11.5, "#0F766E");
      const pts = [];
      for (let t = 0; t <= p; t += 0.01) pts.push([X(t), Y(temp(t))]);
      if (pts.length > 1) drawPath(ctx, pts, "#EA580C", 4);
      const v = temp(p);
      fillBox(ctx, 370, 74, 88, 104, 14, "#1F232B");
      drawText(ctx, `${Math.round(v)}°C`, 414, 112, 21, "#FACC15");
      drawText(ctx, p < 0.33 ? "nung thêm" : v > 200 ? "giảm bớt" : "tăng nhẹ", 414, 146, 12, "#E2E8F0");
      drawBadge(ctx, "Cảm biến báo nhiệt độ, máy tự điều chỉnh", 16, 14, "#C2410C");
    },

    // 67. Đầu phun bị nghẹt
    nozzle_clog(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      fillBox(ctx, 40, 200, 400, 10, 4, "#1F232B");
      const x = 70 + p * 330;
      for (let sx = 70; sx < x; sx += 6) {
        const ok = sx < 180 || (sx > 226 && sx < 246) || (sx > 306 && sx < 316);
        if (ok) fillBox(ctx, sx, 190, 7, 9, 2, "#F97316");
      }
      fillBox(ctx, x - 26, 92, 52, 52, 8, "#475569");
      fillBox(ctx, x - 7, 70, 14, 76, 2, "#FB923C");
      drawPoly(ctx, [[x - 22, 144], [x + 22, 144], [x + 6, 186], [x - 6, 186]], "#D97706");
      drawPoly(ctx, [[x - 9, 144], [x + 9, 144], [x + 3, 184], [x - 3, 184]], "#FDBA74");
      if (x > 180) drawDot(ctx, x, 168, 6, "#111827");
      drawBadge(ctx, x < 180 ? "Ban đầu: vệt nhựa liền mạch" : "Có cặn kẹt trong lỗ phun!", 16, 14, x < 180 ? "#0F766E" : "#DC2626");
    },

    // 68. Kéo tơ giữa hai tháp
    stringing(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      fillBox(ctx, 60, 208, 360, 10, 4, "#1F232B");
      const layers = 8;
      const cur = p * layers;
      const n = Math.floor(cur);
      for (let i = 0; i <= Math.min(n, layers - 1); i++) {
        const y = 196 - i * 14;
        fillBox(ctx, 96, y, 72, 12, 3, "#EA580C");
        fillBox(ctx, 312, y, 72, 12, 3, "#EA580C");
        if (i < n) {
          ctx.save();
          ctx.strokeStyle = "#FB923C";
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(168, y + 3);
          ctx.quadraticCurveTo(240, y + 12 + (i % 3) * 5, 312, y + 3);
          ctx.stroke();
          ctx.restore();
        }
      }
      const f = cur - n;
      const nx = 132 + (n % 2 === 0 ? f : 1 - f) * 216;
      drawNozzle(ctx, nx, 194 - Math.min(n, layers - 1) * 14);
      drawBadge(ctx, "Đầu phun bay qua chỗ trống, nhựa nhỏ thành sợi", 16, 14, "#DC2626");
    },

    // 87. Rút sợi trước khi bay qua khoảng trống
    retraction(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      fillBox(ctx, 60, 208, 360, 10, 4, "#1F232B");
      for (let i = 0; i < 4; i++) {
        fillBox(ctx, 90, 194 - i * 14, 84, 12, 3, "#0D9488");
        fillBox(ctx, 306, 194 - i * 14, 84, 12, 3, "#0D9488");
      }
      const move = clamp01((p - 0.28) / 0.44);
      const lift = Math.min(clamp01((p - 0.12) / 0.14), 1 - clamp01((p - 0.76) / 0.14));
      const x = 132 + move * 216;
      fillBox(ctx, x - 20, 84, 40, 38, 7, "#475569");
      drawPoly(ctx, [[x - 16, 122], [x + 16, 122], [x + 5, 148], [x - 5, 148]], "#D97706");
      fillBox(ctx, x - 5, 56, 10, 88 - lift * 34, 3, "#FB923C");
      if (lift > 0.1 && lift < 1 && p < 0.5) drawArrow(ctx, x + 38, 120, x + 38, 70, "#2563EB", 5);
      if (lift > 0.1 && lift < 1 && p > 0.5) drawArrow(ctx, x + 38, 70, x + 38, 120, "#EA580C", 5);
      const msg = p < 0.28 ? "1. Sợi nhựa nhích ngược lên" : p < 0.74 ? "2. Bay qua chỗ trống: không rỉ nhựa" : "3. Đẩy sợi xuống và in tiếp";
      drawBadge(ctx, msg, 16, 14, "#2563EB");
    },

    // 69. Lệch lớp giữa chừng
    layer_shift(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      fillBox(ctx, 90, 208, 300, 10, 4, "#1F232B");
      const total = 12;
      const n = Math.min(total, Math.floor(p * (total + 2)));
      const bump = n >= 6;
      for (let i = 0; i < n; i++) {
        const dx = i >= 6 ? 34 : 0;
        fillBox(ctx, 176 + dx, 197 - i * 11, 108, 10, 3, i >= 6 ? "#DC2626" : "#EA580C");
      }
      if (n < total) drawNozzle(ctx, 230 + (bump ? 34 : 0) + Math.sin(p * 60) * 34, 205 - n * 11);
      if (bump && n < 9) drawText(ctx, "Trượt!", 356, 128, 20, "#DC2626");
      drawBadge(ctx, bump ? "Dây đai trượt răng: các lớp sau lệch hết" : "Đang in bình thường...", 16, 14, bump ? "#DC2626" : "#0F766E");
    },

    // 70. Nhựa mềm ra dưới nắng nóng
    heat_bend(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const heat = clamp01(p * 1.25);
      drawDot(ctx, 92, 92, 24 + heat * 5, "#FACC15");
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + p * 2;
        drawPath(ctx, [[92 + Math.cos(a) * 36, 92 + Math.sin(a) * 36], [92 + Math.cos(a) * 46, 92 + Math.sin(a) * 46]], "#F59E0B", 4);
      }
      fillBox(ctx, 170, 176, 24, 34, 3, "#475569");
      fillBox(ctx, 376, 176, 24, 34, 3, "#475569");
      const sag = clamp01((heat - 0.55) * 2.2) * 34;
      ctx.save();
      ctx.strokeStyle = "#EA580C";
      ctx.lineWidth = 15;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(174, 168);
      ctx.quadraticCurveTo(285, 168 + sag * 2, 396, 168);
      ctx.stroke();
      ctx.restore();
      drawText(ctx, `${Math.round(28 + heat * 40)}°C`, 285, 100, 30, heat > 0.6 ? "#DC2626" : "#334155");
      drawBadge(ctx, "Thanh nhựa PLA trong xe phơi nắng", 16, 14, "#B45309");
    },

    // 71. Thả rơi hai viên gạch nhựa
    brick_drop(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      drawDivider(ctx, w, h);
      fillBox(ctx, 30, 206, 420, 10, 4, "#1F232B");
      const t = (p * 2) % 1;
      const fall = clamp01(t * 2.4);
      const land = t > 0.42;
      const y = 62 + fall * fall * 104;
      const bounce = land ? Math.abs(Math.sin((t - 0.42) * 11)) * 34 * (1 - t) : 0;
      const brick = (x, yy, c) => {
        fillBox(ctx, x, yy, 84, 40, 5, c);
        fillBox(ctx, x + 12, yy - 9, 22, 11, 3, c);
        fillBox(ctx, x + 50, yy - 9, 22, 11, 3, c);
      };
      brick(78, y, "#F59E0B");
      if (land) drawPath(ctx, [[112, y], [122, y + 14], [110, y + 25], [124, y + 40]], "#7C2D12", 4);
      brick(318, y - bounce, "#DC2626");
      drawText(ctx, "PLA", 120, 226, 14, "#B45309");
      drawText(ctx, "ABS", 360, 226, 14, "#B91C1C");
      drawBadge(ctx, "Cùng thả rơi: viên nào chịu va đập tốt hơn?", 16, 14);
    },

    // 72. 1 mm gồm bao nhiêu lớp 0,2 mm
    layer_count(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const n = Math.min(5, Math.floor(p * 6.5));
      fillBox(ctx, 90, 206, 210, 8, 3, "#1F232B");
      for (let i = 0; i < n; i++) {
        fillBox(ctx, 110, 180 - i * 25, 170, 23, 6, i % 2 ? "#FB923C" : "#EA580C");
        drawText(ctx, "0,2 mm", 195, 192 - i * 25, 12, "#FFFFFF");
      }
      drawArrow(ctx, 316, 205, 316, 78, "#0D9488", 4);
      drawText(ctx, `${(n * 0.2).toFixed(1).replace(".", ",")} mm`, 334, 138, 24, "#0F766E", "left");
      drawText(ctx, `${n} lớp`, 334, 166, 15, "#C2410C", "left");
      drawBadge(ctx, "Phóng to: đếm số lớp trong 1 mm chiều cao", 16, 14, "#0F766E");
    },

    // 73, 74, 81, 92. Cảnh dạng thẻ từng bước
    weigh_math: stepCards("Tính số móc khóa từ một cuộn nhựa", "#C2410C", [
      { big: "1 kg", small: "đổi ra gam", color: "#2563EB" },
      { big: "÷ 10 g", small: "mỗi chiếc móc khóa", color: "#EA580C" },
      { big: "= ?", small: "số chiếc in được", color: "#0D9488", size: 32 }
    ]),
    scale_ratio: stepCards("Thu nhỏ theo tỉ lệ 1 : 1000", "#2563EB", [
      { big: "100 m", small: "tòa tháp thật", color: "#2563EB" },
      { big: "10 000 cm", small: "đổi ra xăng-ti-mét", color: "#7C3AED", size: 20 },
      { big: "÷ 1000 = ?", small: "chiều cao mô hình", color: "#0D9488", size: 20 }
    ]),
    license_card: stepCards("Trước khi dùng mô hình của người khác", "#7C3AED", [
      { big: "Ai làm?", small: "tìm tên người vẽ", color: "#2563EB", size: 20 },
      { big: "Cho phép gì?", small: "đọc phần quy định", color: "#7C3AED", size: 18 },
      { big: "Tôn trọng", small: "công sức của họ", color: "#0D9488", size: 20 }
    ]),
    petg_temp: stepCards("Mỗi loại nhựa cần một nhiệt độ riêng", "#C2410C", [
      { big: "PLA", small: "190 – 220°C", color: "#0D9488", size: 28 },
      { big: "nóng hơn một chút", small: "vì chịu nhiệt tốt hơn", color: "#D97706", size: 13 },
      { big: "PETG", small: "? °C", color: "#DC2626", size: 28 }
    ]),

    // 75. Nắp hộp cần khe hở nhỏ
    fit_gap(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const phase = Math.floor(p * 3) % 3;
      const t = clamp01(((p * 3) % 1) * 1.6);
      const gap = [0, 5, 26][phase];
      const stop = phase === 0 ? 34 : 0;
      fillBox(ctx, 170, 122, 140, 90, 6, "#EA580C");
      fillBox(ctx, 182, 122, 116, 78, 3, "#FFF7ED");
      const y = 60 + t * (62 - stop);
      fillBox(ctx, 156, y - 14, 168, 14, 4, "#0D9488");
      fillBox(ctx, 182 + gap, y, 12, 40, 2, "#0F766E");
      fillBox(ctx, 286 - gap, y, 12, 40, 2, "#0F766E");
      const msg = ["Không có khe hở: kẹt, không đậy được!", "Khe hở nhỏ xíu: đậy vừa khít", "Khe hở quá rộng: nắp lung lay"][phase];
      drawBadge(ctx, msg, 16, 14, ["#DC2626", "#0F766E", "#B45309"][phase]);
    },

    // 76. Hai cách đặt kim tự tháp
    orient_pyramid(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      drawDivider(ctx, w, h);
      fillBox(ctx, 34, 204, 180, 10, 4, "#1F232B");
      fillBox(ctx, 266, 204, 180, 10, 4, "#1F232B");
      drawPoly(ctx, [[124, 104], [186, 203], [62, 203]], "#0D9488");
      const tip = clamp01((p - 0.3) * 2.2);
      ctx.save();
      ctx.translate(356, 203);
      ctx.rotate(Math.sin(p * 40) * 0.03 * (1 - tip) + tip * tip * 1.03);
      drawPoly(ctx, [[0, 0], [62, -99], [-62, -99]], "#EA580C");
      ctx.restore();
      drawBadge(ctx, "Cách đặt 1", 84, 50, "#0F766E");
      drawBadge(ctx, "Cách đặt 2", 316, 50, "#C2410C");
      drawBadge(ctx, "Cách nào đứng vững hơn?", 16, 14);
    },

    // 77. Bàn in chạy tới lui, đầu phun chạy trái phải
    bed_slinger(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const by = Math.sin(p * Math.PI * 4) * 20;
      const hx = Math.sin(p * Math.PI * 6) * 74;
      drawPoly(ctx, [[150, 150 + by], [330, 150 + by], [372, 196 + by], [108, 196 + by]], "#1F232B");
      drawPoly(ctx, [[208, 160 + by], [272, 160 + by], [280, 180 + by], [200, 180 + by]], "#EA580C");
      fillBox(ctx, 82, 60, 12, 136, 4, "#94A3B8");
      fillBox(ctx, 386, 60, 12, 136, 4, "#94A3B8");
      fillBox(ctx, 82, 92, 316, 10, 4, "#64748B");
      drawNozzle(ctx, 240 + hx, 138);
      drawArrow(ctx, 240, 76, 330, 76, "#DC2626", 4);
      drawArrow(ctx, 240, 76, 150, 76, "#DC2626", 4);
      drawText(ctx, "X", 344, 76, 16, "#DC2626");
      drawArrow(ctx, 426, 176, 442, 208, "#2563EB", 4);
      drawArrow(ctx, 426, 176, 410, 144, "#2563EB", 4);
      drawText(ctx, "?", 450, 176, 20, "#2563EB");
      drawBadge(ctx, "Đầu phun: trái – phải · Bàn in: tới – lui", 16, 14, "#2563EB");
    },

    // 78. Lau sạch dấu tay trên bàn in
    wipe_bed(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      fillBox(ctx, 60, 62, 360, 146, 12, "#1F232B");
      const x = 60 + clamp01(p * 1.2) * 330;
      [[120, 104], [196, 160], [262, 98], [330, 168], [384, 112]].forEach(([sx, sy]) => {
        if (sx < x) return;
        for (let r = 5; r <= 15; r += 5) {
          ctx.strokeStyle = "rgba(251, 191, 36, 0.75)";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(sx, sy, r * 0.75, r, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      });
      if (p < 0.85) fillBox(ctx, x - 22, 68, 46, 134, 10, "#E0F2FE");
      else drawText(ctx, "✨ Sạch bong!", 240, 135, 24, "#FACC15");
      drawBadge(ctx, "Lau hết vết dầu từ dấu vân tay", 16, 14, "#0369A1");
    },

    // 79. Bàn nghiêng và bàn đã cân
    bed_level(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const tilt = (1 - clamp01((p - 0.4) * 3)) * 0.13;
      const x = 240 + Math.sin(p * Math.PI * 6) * 130;
      ctx.save();
      ctx.translate(240, 186);
      ctx.rotate(tilt);
      fillBox(ctx, -170, 0, 340, 14, 5, "#1F232B");
      ctx.restore();
      const top = 186 + Math.tan(tilt) * (x - 240);
      drawNozzle(ctx, x, 158);
      drawPath(ctx, [[x + 24, 160], [x + 24, top]], "#DC2626", 3);
      drawText(ctx, "khe hở", x + 32, 172, 12, "#DC2626", "left");
      drawBadge(ctx, tilt > 0.02 ? "Bàn nghiêng: khe hở chỗ to, chỗ nhỏ" : "Đã cân: khe hở chỗ nào cũng như nhau", 16, 14, tilt > 0.02 ? "#DC2626" : "#0F766E");
    },

    // 80. Gửi file lên trạm vũ trụ
    space_iss(ctx, w, h, p) {
      ctx.fillStyle = "#0F172A";
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 40; i++) drawDot(ctx, (i * 97) % w, (i * 53) % 170, i % 4 === 0 ? 1.8 : 1, "#CBD5E1");
      drawDot(ctx, 90, 330, 160, "#2563EB");
      drawDot(ctx, 60, 226, 34, "#22C55E");
      fillBox(ctx, 304, 92, 100, 34, 10, "#E2E8F0");
      fillBox(ctx, 246, 84, 50, 50, 3, "#3B82F6");
      fillBox(ctx, 412, 84, 50, 50, 3, "#3B82F6");
      const t = clamp01(p * 2);
      if (t < 1) {
        const fx = 116 + t * 224;
        const fy = 178 - t * 68;
        fillBox(ctx, fx - 13, fy - 15, 26, 30, 4, "#FACC15");
        drawText(ctx, "3D", fx, fy, 11, "#1F232B");
      } else {
        const q = clamp01((p - 0.5) * 3);
        ctx.save();
        ctx.translate(354, 178);
        ctx.rotate(Math.sin(p * 9) * 0.3);
        ctx.scale(q, q);
        fillBox(ctx, -34, -6, 60, 12, 5, "#F97316");
        drawDot(ctx, 32, 0, 14, "#F97316");
        drawDot(ctx, 37, 0, 6, "#0F172A");
        ctx.restore();
      }
      drawBadge(ctx, t < 1 ? "Trái Đất gửi lên một file nhỏ..." : "...và món đồ xuất hiện trên trạm!", 16, 14, "#C2410C");
    },

    // 82. Đục bỏ bớt và đắp thêm
    add_vs_cut(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      drawDivider(ctx, w, h);
      const t = clamp01(p * 1.2);
      const top = 78 + t * 62;
      fillBox(ctx, 70, 78, 100, 124, 4, "#E7D3B1");
      drawPoly(ctx, [[70, 78], [170, 78], [170, 78 + t * 124], [120, 78 + t * 20], [70, 78 + t * 124]], "#FAF9F5");
      drawPoly(ctx, [[120, 78 + t * 20], [170, 78 + t * 124], [170, 202], [70, 202], [70, 78 + t * 124]], "#B45309");
      for (let i = 0; i < Math.floor(t * 26); i++) {
        drawPoly(ctx, [[34 + ((i * 41) % 172), 206 - (i % 3) * 6], [42 + ((i * 41) % 172), 202 - (i % 3) * 6], [40 + ((i * 41) % 172), 212 - (i % 3) * 6]], "#D6A766");
      }
      const n = Math.floor(t * 12);
      for (let i = 0; i < n; i++) {
        const lw = 100 - i * 7.6;
        fillBox(ctx, 360 - lw / 2, 192 - i * 9, lw, 8, 2, i % 2 ? "#14B8A6" : "#0D9488");
      }
      if (t < 1) drawPath(ctx, [[126, top - 24], [138, top - 44]], "#475569", 7);
      drawText(ctx, "Đục bỏ bớt", 120, 226, 13, "#92400E");
      drawText(ctx, "Đắp thêm vào", 360, 226, 13, "#0F766E");
      drawBadge(ctx, "Bên nào để lại nhiều vụn thừa hơn?", 16, 14);
    },

    // 85. Laser quét trên mặt bột
    sls_laser(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      fillBox(ctx, 80, 128, 320, 88, 6, "#CBD5E1");
      fillBox(ctx, 90, 128, 300, 78, 2, "#F8FAFC");
      for (let i = 0; i < 90; i++) drawDot(ctx, 94 + ((i * 37) % 292), 134 + ((i * 23) % 68), 1.8, "#94A3B8");
      const layers = 5;
      const cur = p * layers;
      const n = Math.floor(cur);
      const f = cur - n;
      for (let i = 0; i < n; i++) fillBox(ctx, 180, 194 - i * 13, 120, 12, 2, "#7C3AED");
      const x = 180 + f * 120;
      const y = 194 - n * 13;
      fillBox(ctx, 180, y, f * 120, 12, 2, "#A78BFA");
      fillBox(ctx, 216, 48, 48, 24, 6, "#1F232B");
      drawPath(ctx, [[240, 72], [x, y + 4]], "#EF4444", 3);
      drawDot(ctx, x, y + 4, 6, "#FCA5A5");
      drawBadge(ctx, "Tia sáng nung nóng, các hạt dính lại với nhau", 16, 14, "#7C3AED");
    },

    // 86. Góc nghiêng và độ võng
    overhang_angle(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      fillBox(ctx, 120, 208, 240, 10, 4, "#1F232B");
      const sweep = 0.5 - 0.5 * Math.cos(p * Math.PI * 2);
      const a = sweep * (Math.PI / 2) * 0.96;
      const ok = a <= Math.PI / 4;
      const n = 13;
      for (let i = 0; i < n; i++) {
        const d = i * 10;
        const sag = ok ? 0 : (a - Math.PI / 4) * i * i * 0.34;
        fillBox(ctx, 180 + Math.sin(a) * d, 198 - Math.cos(a) * d + sag, 42, 9, 3, ok ? "#0D9488" : "#DC2626");
      }
      drawPath(ctx, [[180, 204], [180, 60]], "#94A3B8", 2, [5, 5]);
      ctx.strokeStyle = "#2563EB";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(180, 204, 46, -Math.PI / 2, -Math.PI / 2 + a);
      ctx.stroke();
      drawText(ctx, "thẳng đứng", 172, 72, 11.5, "#64748B", "right");
      drawBadge(ctx, ok ? "Nghiêng ít: lớp trên vẫn tựa lên lớp dưới" : "Nghiêng quá nửa góc vuông: nhựa bị võng!", 16, 14, ok ? "#0F766E" : "#DC2626");
    },

    // 88. Xếp khối nhỏ thành khối to gấp đôi mỗi cạnh
    cube_scale(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const cube = (cx, cy, s, c) => {
        const dx = s * 0.87;
        const dy = s * 0.5;
        drawPoly(ctx, [[cx, cy - s], [cx + dx, cy - s - dy], [cx, cy - s - 2 * dy], [cx - dx, cy - s - dy]], c[0]);
        drawPoly(ctx, [[cx, cy], [cx + dx, cy - dy], [cx + dx, cy - dy - s], [cx, cy - s]], c[1]);
        drawPoly(ctx, [[cx, cy], [cx - dx, cy - dy], [cx - dx, cy - dy - s], [cx, cy - s]], c[2]);
      };
      const s = 38;
      cube(100, 190, s, ["#FDBA74", "#C2410C", "#EA580C"]);
      drawText(ctx, "cạnh × 1", 100, 212, 13, "#C2410C");
      const n = Math.floor(clamp01(p * 1.2) * 8.01);
      const spots = [];
      for (let z = 0; z < 2; z++) [[0, 1], [-1, 0], [1, 0], [0, -1]].forEach(([u, v]) => spots.push([u, v, z]));
      spots.slice(0, n).forEach(([u, v, z]) => cube(320 + u * s * 0.87, 172 - v * s * 0.5 - z * s, s - 1.5, ["#5EEAD4", "#0F766E", "#14B8A6"]));
      drawText(ctx, "cạnh × 2", 320, 212, 13, "#0F766E");
      drawBadge(ctx, "Đếm số khối nhỏ cần để xếp khối to", 16, 14);
    },

    // 89. Móc bị tách theo đường lớp
    layer_split(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const pull = clamp01(p * 1.6);
      const broke = pull > 0.7 ? (pull - 0.7) * 110 : 0;
      for (let i = 0; i < 12; i++) {
        const off = i < 6 ? broke : -broke * 0.3;
        fillBox(ctx, 176, 190 - i * 11 + off * 0.5, 74, 10, 3, i % 2 ? "#FB923C" : "#EA580C");
      }
      drawArrow(ctx, 213, 70, 213, 48, "#2563EB", 5);
      drawArrow(ctx, 213, 206, 213, 230, "#2563EB", 5);
      drawText(ctx, "Kéo", 236, 58, 13, "#1D4ED8", "left");
      if (broke > 0) drawArrow(ctx, 340, 138, 264, 138, "#DC2626", 5);
      if (broke > 0) drawText(ctx, "gãy ở đây", 350, 138, 14, "#DC2626", "left");
      drawBadge(ctx, "Các lớp nằm ngang, lực kéo theo chiều dọc", 16, 14, "#C2410C");
    },

    // 90. Sợi nhựa đi trong ống dài tới đầu phun
    bowden_tube(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const x = 320 + Math.sin(p * Math.PI * 4) * 60;
      const curve = (t) => {
        const u = 1 - t;
        return [u * u * u * 100 + 3 * u * u * t * 120 + 3 * u * t * t * x + t * t * t * x, u * u * u * 128 + 3 * u * u * t * 30 + 3 * u * t * t * 30 + t * t * t * 136];
      };
      const pts = [];
      for (let t = 0; t <= 1.001; t += 0.05) pts.push(curve(t));
      drawPath(ctx, pts, "#CBD5E1", 13);
      drawPath(ctx, pts, "#FFFFFF", 8);
      for (let i = 0; i < 9; i++) {
        const [dx, dy] = curve((p * 2 + i / 9) % 1);
        drawDot(ctx, dx, dy, 4, "#F97316");
      }
      fillBox(ctx, 52, 128, 96, 58, 10, "#475569");
      drawGear(ctx, 84, 157, 16, p * 14, "#94A3B8", "#475569");
      drawGear(ctx, 118, 157, 16, -p * 14, "#94A3B8", "#475569");
      fillBox(ctx, 240, 208, 210, 10, 4, "#1F232B");
      drawNozzle(ctx, x, 172);
      drawText(ctx, "bộ đùn", 100, 202, 13, "#334155");
      drawText(ctx, "đầu phun", x + 24, 156, 13, "#334155", "left");
      drawBadge(ctx, "Kiểu Bowden: xem sợi nhựa đi đường nào", 16, 14);
    },

    // 91. Mỗi giây đi được 60 mm
    speed_line(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const y = 158;
      drawPath(ctx, [[50, y], [430, y]], "#CBD5E1", 8);
      const t = clamp01(p * 1.15);
      const x = 50 + t * 380;
      drawPath(ctx, [[50, y], [x, y]], "#EA580C", 8);
      for (let i = 0; i <= 5; i++) {
        const tx = 50 + i * 76;
        drawPath(ctx, [[tx, y + 12], [tx, y + 24]], "#475569", 2);
        drawText(ctx, `${i * 60}`, tx, y + 38, 12, "#475569");
      }
      drawNozzle(ctx, x, y - 6);
      drawText(ctx, "mm", 456, y + 38, 12, "#475569");
      drawBadge(ctx, "Cứ 1 giây, đầu phun đi được 60 mm (một vạch)", 16, 14, "#2563EB");
    },

    // 93. Cột chống tan trong nước
    dissolve_support(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      fillBox(ctx, 110, 62, 260, 156, 12, "#7DD3FC");
      fillBox(ctx, 118, 58, 244, 18, 2, "#FAF9F5");
      const left = 1 - clamp01((p - 0.1) * 1.3);
      ctx.globalAlpha = left;
      for (let i = 0; i < 3; i++) {
        fillBox(ctx, 156 + i * 18, 140, 10, 66, 2, "#FFFFFF");
        fillBox(ctx, 278 + i * 18, 140, 10, 66, 2, "#FFFFFF");
      }
      ctx.globalAlpha = 1;
      for (let i = 0; i < 14; i++) {
        const t = (p * 2 + i / 14) % 1;
        ctx.globalAlpha = (1 - t) * (left > 0 ? 0.9 : 0);
        drawDot(ctx, (i % 2 ? 176 : 298) + Math.sin(i * 3) * 24, 196 - t * 96, 3, "#FFFFFF");
      }
      ctx.globalAlpha = 1;
      fillBox(ctx, 222, 112, 36, 94, 4, "#EA580C");
      fillBox(ctx, 146, 112, 188, 28, 6, "#EA580C");
      drawBadge(ctx, left > 0.05 ? "Ngâm nước: phần màu trắng đang tan..." : "Chỉ còn lại mẫu in màu cam!", 16, 14, "#0369A1");
    },

    // 94. Chân mẫu bị ép phình ra
    elephant_foot(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const t = clamp01(p * 1.3);
      fillBox(ctx, 90, 206, 300, 12, 4, "#DC2626");
      const n = Math.max(1, Math.floor(t * 11));
      for (let i = 0; i < n; i++) {
        const press = i < 3 ? (3 - i) * 9 * t : 0;
        const lw = 110 + press * 2;
        fillBox(ctx, 240 - lw / 2, 194 - i * 12, lw, 11, 4, i < 3 ? "#C2410C" : "#F97316");
      }
      if (t < 1) drawNozzle(ctx, 240 + Math.sin(p * 50) * 44, 204 - n * 12);
      if (t > 0.5) {
        drawArrow(ctx, 150, 180, 118, 180, "#2563EB", 4);
        drawArrow(ctx, 330, 180, 362, 180, "#2563EB", 4);
      }
      drawBadge(ctx, "Các lớp sát bàn bị ép và bè ra hai bên", 16, 14, "#DC2626");
    },

    // 96. Nhiều mảnh rời gộp thành một khối
    merge_parts(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      const t = clamp01((p - 0.15) * 2);
      const e = t * t * (3 - 2 * t);
      if (t < 1) {
        for (let i = 0; i < 20; i++) {
          const a = i * 2.4;
          const d = (1 - e) * (54 + (i % 4) * 26);
          fillBox(ctx, 240 + Math.cos(a) * d * 1.7 - 11, 132 + Math.sin(a) * d * 0.5 - 9, 22, 18, 4, ["#64748B", "#94A3B8", "#475569"][i % 3]);
        }
      } else {
        drawPoly(ctx, [[196, 88], [284, 88], [264, 156], [284, 196], [196, 196], [216, 156]], "#0D9488");
        drawDot(ctx, 240, 122, 13, "#CCFBF1");
      }
      drawText(ctx, t < 1 ? "20 mảnh ghép" : "1 khối liền, nhẹ hơn", 240, 222, 15, t < 1 ? "#475569" : "#0F766E");
      drawBadge(ctx, "Vòi phun nhiên liệu của động cơ máy bay", 16, 14);
    },

    // 97. In lưới gel chứa các chấm nhỏ
    bioprint_cells(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      fillBox(ctx, 90, 190, 300, 24, 12, "#BAE6FD");
      const rows = 5;
      const cur = clamp01(p * 1.1) * rows;
      const n = Math.min(rows - 1, Math.floor(cur));
      for (let i = 0; i <= n; i++) {
        const f = i < n ? 1 : clamp01(cur - n);
        const y = 176 - i * 18;
        fillBox(ctx, 140, y, 200 * f, 16, 8, "#F9A8D4");
        for (let k = 0; k < 10 * f - 0.5; k++) {
          const cx = 150 + k * 20;
          drawDot(ctx, cx, y + 8 + Math.sin(p * 20 + k + i) * 1.5, 5, "#DB2777");
          drawDot(ctx, cx, y + 8 + Math.sin(p * 20 + k + i) * 1.5, 2, "#FDF2F8");
        }
      }
      drawNozzle(ctx, 140 + clamp01(cur - n) * 200, 174 - n * 18);
      drawBadge(ctx, "Các chấm nhỏ trong gel vẫn đang cử động!", 16, 14, "#BE185D");
    },

    // 100. Bình hoa in theo đường xoắn ốc
    vase_spiral(ctx, w, h, p) {
      drawGridBg(ctx, w, h);
      fillBox(ctx, 130, 212, 220, 10, 4, "#1F232B");
      const R = (t) => 46 + Math.sin(t * Math.PI * 1.5) * 24;
      const turns = 13;
      const end = clamp01(p * 1.12);
      const pts = [];
      let x = 240;
      let y = 208;
      for (let t = 0; t <= end; t += 0.004) {
        x = 240 + Math.cos(t * turns * Math.PI * 2) * R(t);
        y = 206 - t * 136 + Math.sin(t * turns * Math.PI * 2) * 6;
        pts.push([x, y]);
      }
      if (pts.length > 1) drawPath(ctx, pts, "#0EA5E9", 5);
      if (end < 1) drawNozzle(ctx, x, y - 2);
      drawBadge(ctx, "Một đường nhựa liền mạch từ đáy lên miệng", 16, 14, "#0369A1");
    }
  };

  class HintVideoPlayer {
    constructor(canvas, progressBarEl, timeLabelEl, playToggleBtn) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.progressBarEl = progressBarEl;
      this.timeLabelEl = timeLabelEl;
      this.playToggleBtn = playToggleBtn;

      this.animId = "layers";
      this.isPlaying = false;
      this.elapsed = 0;
      this.lastTs = 0;
      this.rafId = null;

      this._tick = this._tick.bind(this);
    }

    setScene(animId, autoPlay = true) {
      this.animId = SCENES[animId] ? animId : "layers";
      this.elapsed = 0;
      this.lastTs = 0;
      this._renderFrame();
      if (autoPlay) {
        this.play();
      } else {
        this.pause();
      }
    }

    play() {
      if (this.isPlaying) return;
      this.isPlaying = true;
      this.lastTs = performance.now();
      this._updatePlayLabel();
      this.rafId = requestAnimationFrame(this._tick);
    }

    pause() {
      this.isPlaying = false;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      this._updatePlayLabel();
    }

    toggle() {
      if (this.isPlaying) this.pause();
      else this.play();
    }

    replay() {
      this.elapsed = 0;
      this.lastTs = performance.now();
      this._renderFrame();
      if (!this.isPlaying) this.play();
    }

    _updatePlayLabel() {
      if (this.playToggleBtn) {
        this.playToggleBtn.textContent = this.isPlaying ? "⏸ Tạm dừng" : "▶ Phát tiếp";
      }
    }

    _tick(now) {
      if (!this.isPlaying) return;
      const dt = Math.min(0.1, (now - this.lastTs) / 1000);
      this.lastTs = now;
      this.elapsed = (this.elapsed + dt) % DURATION_SEC;
      this._renderFrame();
      this.rafId = requestAnimationFrame(this._tick);
    }

    _renderFrame() {
      const logicalW = 480;
      const logicalH = 240;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (this.canvas.width !== logicalW * dpr || this.canvas.height !== logicalH * dpr) {
        this.canvas.width = logicalW * dpr;
        this.canvas.height = logicalH * dpr;
      }

      this.ctx.save();
      this.ctx.scale(dpr, dpr);
      const progress = this.elapsed / DURATION_SEC;
      const drawFn = SCENES[this.animId] || SCENES.layers;
      drawFn(this.ctx, logicalW, logicalH, progress);
      this.ctx.restore();

      if (this.progressBarEl) {
        this.progressBarEl.style.width = `${Math.round(progress * 100)}%`;
      }
      if (this.timeLabelEl) {
        const cur = Math.floor(this.elapsed);
        this.timeLabelEl.textContent = `0:0${cur} / 0:0${Math.floor(DURATION_SEC)}`;
      }
    }
  }

  window.HintVideoPlayer = HintVideoPlayer;
})();
