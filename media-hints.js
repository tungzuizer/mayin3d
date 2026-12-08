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
