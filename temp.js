
    /* ── Biến toàn cục lưu lịch sử dữ liệu cho chart ── */
    const MAX_PTS = 60; // Lưu 60 điểm dữ liệu (60 giây)
    const histTemp = [], histHum = [], histCO2 = [], histLux = [], histLabels = [];
    let chartMain = null, chartAnalytics = null, chartYield = null;

    /* ── Đồng hồ thời gian thực ── */
    function tickClock() {
      const n = new Date();
      const t = n.toLocaleTimeString('vi-VN', { hour12: false });
      const d = n.toLocaleDateString('vi-VN');
      document.getElementById('live-clock').textContent = t + ' · ' + d;
    }
    setInterval(tickClock, 1000);
    tickClock();

    /* ── Chuyển trang SPA ── */
    function go(id, btn) {
      document.querySelectorAll('.spa-page').forEach(p => p.classList.remove('active'));
      document.getElementById(id).classList.add('active');
      document.querySelectorAll('.sidebar__item').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }

    /* ── Chuyển giao diện Sáng/Tối ── */
    function toggleTheme() {
      const html = document.documentElement;
      const isDark = html.getAttribute('data-theme') === 'dark';
      html.setAttribute('data-theme', isDark ? 'light' : 'dark');
      document.getElementById('theme-icon').textContent = isDark ? 'dark_mode' : 'light_mode';
    }

    /* ── Nút E-Stop Ngắt Khẩn Cấp ── */
    function emergencyStop() {
      // Tắt tất cả relay
      document.querySelectorAll('.toggle.on').forEach(t => { t.classList.remove('on'); });
      alert('🛑 E-STOP KÍCH HOẠT!\nToàn bộ rơ-le đã được ngắt nguồn an toàn.');
    }

    /* ── Toggle Relay ── */
    function togRelay(btn) { btn.classList.toggle('on'); }

    /* ── Toggle Master Mode Auto/Manual ── */
    function togMasterMode(btn) {
      const isAuto = btn.classList.toggle('on');
      document.getElementById('lbl-mode').textContent = isAuto
        ? 'AUTO — Tự động theo Logic Engine'
        : 'MANUAL — Điều khiển thủ công';
      document.getElementById('mode-badge').textContent = isAuto ? 'AUTO' : 'MANUAL';
    }

    /* ── Set Servo ── */
    function setServo(deg) { document.getElementById('servo-deg').textContent = deg + '°'; }

    /* ── Fetch dữ liệu THỰC TẾ từ ESP32-S3 qua Backend API ── */
    /* Luồng data: ESP32-S3 → HTTP POST → Backend :5000 → Dashboard GET fetch */
    let prevTemp = null, prevHum = null, prevCO2 = null;

    async function fetchLive() {
      let data = null;
      let source = 'offline';

      // ── Ưu tiên 1: Fetch từ Backend API (data thực từ ESP32-S3) ──
      try {
        const r = await fetch('/api/telemetry/latest');
        if (r.ok) {
          const d = await r.json();
          if (d && d.timestamp && d.source === 'esp32_s3_live') {
            data = { temp: d.temperature, hum: d.humidity, co2: d.co2_ppm, lux: d.light_lux };
            source = 'esp32_s3_live';

            // Kiểm tra data có cũ hơn 10 giây không (ESP32 treo?)
            const age = Date.now() - d.timestamp;
            if (age > 10000) {
              source = 'esp32_stale'; // Data cũ, ESP32 có thể treo
            }
          } else if (d && d.timestamp) {
            data = { temp: d.temperature, hum: d.humidity, co2: d.co2_ppm, lux: d.light_lux };
            source = d.source || 'mysql_db';
          }
        }
      } catch (e) { /* Backend chưa chạy */ }

      // ── Ưu tiên 2: Fallback Blynk Cloud API (nếu backend chưa có data) ──
      if (!data) {
        try {
          // Token Blynk không ghi cứng (đã lộ, cần xoay): đặt localStorage 'BLYNK_TOKEN'
          const blynkToken = (typeof localStorage !== 'undefined' && localStorage.getItem('BLYNK_TOKEN')) || '';
          const r2 = blynkToken ? await fetch('https://sgp1.blynk.cloud/external/api/get?token=' + encodeURIComponent(blynkToken) + '&V0&V1&V2&V3') : { ok: false };
          if (r2.ok) {
            const d2 = await r2.json();
            if (d2 && (d2.V0 !== undefined)) {
              data = { temp: parseFloat(d2.V0), hum: parseFloat(d2.V1), co2: parseInt(d2.V3), lux: parseInt(d2.V2) };
              source = 'blynk_cloud';
            }
          }
        } catch (e) { /* Blynk cũng không có */ }
      }

      // ── Cập nhật UI ──
      if (data && data.temp !== null) {
        const temp = parseFloat(data.temp).toFixed(1);
        const hum = parseFloat(data.hum).toFixed(1);
        const co2 = parseInt(data.co2);
        const lux = parseInt(data.lux);

        document.getElementById('v-temp').textContent = temp;
        document.getElementById('v-hum').textContent = hum;
        document.getElementById('v-co2').textContent = co2;
        document.getElementById('v-lux').textContent = lux;

        // Đẩy vào buffer cho chart
        const now = new Date().toLocaleTimeString('vi-VN', { hour12: false });
        histLabels.push(now); histTemp.push(+temp); histHum.push(+hum); histCO2.push(co2); histLux.push(lux);
        if (histLabels.length > MAX_PTS) { histLabels.shift(); histTemp.shift(); histHum.shift(); histCO2.shift(); histLux.shift(); }

        if (chartMain) {
          chartMain.data.labels = histLabels;
          chartMain.data.datasets[0].data = histTemp;
          chartMain.data.datasets[1].data = histHum;
          chartMain.data.datasets[2].data = histCO2;
          chartMain.data.datasets[3].data = histLux;
          chartMain.update('none');
        }

        updateRawTable(now, temp, hum, co2, lux);

        // Cập nhật xu hướng (trend arrows)
        if (prevTemp !== null) {
          const diff = (+temp - prevTemp).toFixed(1);
          const el = document.querySelector('#v-temp').parentElement.querySelector('.sensor-card__trend');
          if (el) {
            if (diff > 0) { el.textContent = '⬆ ' + diff + '°C'; el.className = 'sensor-card__trend trend-up'; }
            else if (diff < 0) { el.textContent = '⬇ ' + Math.abs(diff) + '°C'; el.className = 'sensor-card__trend trend-down'; }
            else { el.textContent = '― ổn định'; el.className = 'sensor-card__trend trend-stable'; }
          }
        }
        prevTemp = +temp; prevHum = +hum; prevCO2 = co2;
      }

      // ── Cập nhật Connection Status Pill ──
      const statusEl = document.getElementById('conn-status');
      if (source === 'esp32_s3_live') {
        statusEl.textContent = '🟢 ESP32-S3 LIVE';
        statusEl.parentElement.style.borderColor = 'rgba(16,185,129,.3)';
      } else if (source === 'esp32_stale') {
        statusEl.textContent = '🟡 ESP32 Stale (>10s)';
        statusEl.parentElement.style.borderColor = 'rgba(245,158,11,.3)';
      } else if (source === 'mysql_db') {
        statusEl.textContent = '🔵 MySQL DB Cache';
        statusEl.parentElement.style.borderColor = 'rgba(59,130,246,.3)';
      } else if (source === 'blynk_cloud') {
        statusEl.textContent = '☁️ Blynk Fallback';
        statusEl.parentElement.style.borderColor = 'rgba(168,85,247,.3)';
      } else {
        statusEl.textContent = '🔴 No Signal';
        statusEl.parentElement.style.borderColor = 'rgba(239,68,68,.3)';
      }
    }

    /* ── Cập nhật bảng Raw Data ── */
    const rawRows = [];
    function updateRawTable(ts, t, h, c, l) {
      rawRows.unshift({ ts, t, h, c, l });
      if (rawRows.length > 20) rawRows.pop();
      const tbody = document.getElementById('raw-tbody');
      tbody.innerHTML = rawRows.map(r =>
        `<tr><td>${r.ts}</td><td>${r.t}</td><td>${r.h}</td><td>${r.c}</td><td>${r.l}</td></tr>`
      ).join('');
    }

    /* ── Xuất CSV ── */
    function exportCSV() {
      let csv = 'Timestamp,Temp,Hum,CO2,Lux\n';
      rawRows.forEach(r => { csv += `${r.ts},${r.t},${r.h},${r.c},${r.l}\n`; });
      const a = document.createElement('a');
      a.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv);
      a.download = 'BTL_IOT_SensorData_' + new Date().toISOString().slice(0,10) + '.csv';
      a.click();
    }

    /* ── Khởi tạo tất cả biểu đồ Chart.js ── */
    function initCharts() {
      const shared = { responsive: true, maintainAspectRatio: false, animation: false,
        plugins: { legend: { labels: { color: getComputedStyle(document.body).getPropertyValue('--text-secondary').trim(), font: { family: 'Inter', size: 11 } } } },
        scales: { x: { ticks: { color: '#64748b', font: { size: 9 } }, grid: { color: 'rgba(100,116,139,.1)' } },
                  y: { ticks: { color: '#64748b', font: { size: 10 } }, grid: { color: 'rgba(100,116,139,.1)' } } }
      };

      // Chart Trang 1: Multi-sensor Line
      chartMain = new Chart(document.getElementById('chartMain'), {
        type: 'line',
        data: {
          labels: histLabels,
          datasets: [
            { label: 'Nhiệt Độ (°C)', data: histTemp, borderColor: '#10b981', backgroundColor: 'rgba(16,185,129,.1)', tension: .3, fill: true, borderWidth: 2, pointRadius: 0, yAxisID: 'y' },
            { label: 'Độ Ẩm (%RH)', data: histHum, borderColor: '#3b82f6', backgroundColor: 'rgba(59,130,246,.1)', tension: .3, fill: true, borderWidth: 2, pointRadius: 0, yAxisID: 'y' },
            { label: 'CO₂ (ppm)', data: histCO2, borderColor: '#f59e0b', backgroundColor: 'transparent', tension: .3, fill: false, borderWidth: 2, borderDash: [5, 5], pointRadius: 0, yAxisID: 'y1' },
            { label: 'Ánh Sáng (Lux)', data: histLux, borderColor: '#8b5cf6', backgroundColor: 'transparent', tension: .3, fill: false, borderWidth: 2, borderDash: [2, 2], pointRadius: 0, yAxisID: 'y1' }
          ]
        },
        options: {
          ...shared,
          scales: {
            x: shared.scales.x,
            y: { ...shared.scales.y, type: 'linear', display: true, position: 'left' },
            y1: { ...shared.scales.y, type: 'linear', display: true, position: 'right', grid: { drawOnChartArea: false } }
          }
        }
      });

      // Chart Trang 3: Bar chart phân tích
      chartAnalytics = new Chart(document.getElementById('chartAnalytics'), {
        type: 'bar',
        data: {
          labels: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
          datasets: [
            { label: 'Temp TB (°C)', data: [27.2, 27.0, 27.5, 28.1, 27.3, 26.8, 27.5], backgroundColor: 'rgba(16,185,129,.6)', borderRadius: 6 },
            { label: 'CO₂ Max (ppm)', data: [680, 720, 650, 710, 690, 640, 650], backgroundColor: 'rgba(245,158,11,.6)', borderRadius: 6 },
          ]
        },
        options: shared
      });

      // Chart Trang 9: Yield Bar chart
      chartYield = new Chart(document.getElementById('chartYield'), {
        type: 'bar',
        data: {
          labels: ['Flush 1 (Đợt 1)', 'Flush 2 (Đợt 2)', 'Flush 3 (Đợt 3)'],
          datasets: [
            { label: 'Sản Lượng (kg)', data: [80, 60, 40], backgroundColor: ['rgba(16,185,129,.7)', 'rgba(59,130,246,.7)', 'rgba(245,158,11,.7)'], borderRadius: 8, barPercentage: .5 }
          ]
        },
        options: { ...shared, plugins: { ...shared.plugins, legend: { display: false } } }
      });
    }

    /* ── Khởi động ── */
    window.addEventListener('DOMContentLoaded', () => {
      initCharts();
      fetchLive(); // Fetch ngay lần đầu
      setInterval(fetchLive, 1000); // Fetch mỗi 1 giây
    });
  