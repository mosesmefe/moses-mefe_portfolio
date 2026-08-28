/**
 * Dr. Moses Mefe Academic Portfolio
 * Interactive GNSS Constellation & Ionospheric TEC Simulation
 */

class GNSSIonosphereSim {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    
    // Simulation parameters
    this.state = {
      stormMode: false,
      showSignals: true,
      speed: 1.0,
      baseTec: 24.5,
      time: 0,
      activeSatellites: 12,
      s4Index: 0.08,
      dop: 1.2
    };
    
    // Tracking stations
    this.groundStation = {
      name: 'ABU Zaria Station (ABUZ)',
      lat: 11.15,
      lon: 7.65,
      angle: Math.PI * 0.55 // Visual position on 2D view
    };
    
    // GNSS Satellites
    this.satellites = [
      { id: 'GPS-PRN12', constellation: 'GPS', orbitRadius: 210, speed: 0.007, angle: 0.2, color: '#38bdf8' },
      { id: 'GPS-PRN24', constellation: 'GPS', orbitRadius: 210, speed: 0.007, angle: 2.1, color: '#38bdf8' },
      { id: 'GAL-E05', constellation: 'Galileo', orbitRadius: 230, speed: 0.006, angle: 1.4, color: '#34d399' },
      { id: 'GAL-E19', constellation: 'Galileo', orbitRadius: 230, speed: 0.006, angle: 4.2, color: '#34d399' },
      { id: 'GLO-R08', constellation: 'GLONASS', orbitRadius: 190, speed: 0.008, angle: 3.3, color: '#fbbf24' },
      { id: 'BDS-C02', constellation: 'BeiDou', orbitRadius: 245, speed: 0.005, angle: 5.1, color: '#a855f7' }
    ];
    
    this.init();
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());
    
    // Hook UI controls
    const stormBtn = document.getElementById('toggle-storm-btn');
    if (stormBtn) {
      stormBtn.addEventListener('click', () => this.toggleStormMode());
    }
    
    const signalBtn = document.getElementById('toggle-signals-btn');
    if (signalBtn) {
      signalBtn.addEventListener('click', () => this.toggleSignals());
    }
    
    // Start animation loop
    this.animate();
  }

  resize() {
    if (!this.canvas) return;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    this.width = rect.width;
    this.height = Math.min(460, Math.max(340, rect.width * 0.55));
    
    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    
    this.ctx.scale(dpr, dpr);
    this.cx = this.width / 2;
    this.cy = this.height / 2 + 10;
    this.earthRadius = Math.min(this.width, this.height) * 0.22;
  }

  toggleStormMode() {
    this.state.stormMode = !this.state.stormMode;
    const stormBtn = document.getElementById('toggle-storm-btn');
    const stormBadge = document.getElementById('storm-status-badge');
    const tecDisplay = document.getElementById('telemetry-tec');
    const s4Display = document.getElementById('telemetry-s4');
    
    if (this.state.stormMode) {
      if (stormBtn) {
        stormBtn.innerHTML = `<span class="flex items-center gap-1.5 text-amber-400 font-semibold"><span class="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span> Storm Active (CME)</span>`;
        stormBtn.classList.add('border-amber-500/50', 'bg-amber-500/10');
      }
      if (stormBadge) {
        stormBadge.textContent = 'Severe Geomagnetic Storm (Kp 8+)';
        stormBadge.className = 'px-2.5 py-0.5 rounded-full text-xs font-mono bg-red-500/20 text-red-300 border border-red-500/40';
      }
      this.state.baseTec = 78.4;
      this.state.s4Index = 0.65;
    } else {
      if (stormBtn) {
        stormBtn.innerHTML = `<span class="flex items-center gap-1.5 text-slate-300"><span class="w-2 h-2 rounded-full bg-emerald-400"></span> Quiet Ionosphere</span>`;
        stormBtn.classList.remove('border-amber-500/50', 'bg-amber-500/10');
      }
      if (stormBadge) {
        stormBadge.textContent = 'Quiet Conditions (Kp 2)';
        stormBadge.className = 'px-2.5 py-0.5 rounded-full text-xs font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/40';
      }
      this.state.baseTec = 24.5;
      this.state.s4Index = 0.08;
    }
  }

  toggleSignals() {
    this.state.showSignals = !this.state.showSignals;
    const signalBtn = document.getElementById('toggle-signals-btn');
    if (signalBtn) {
      signalBtn.textContent = this.state.showSignals ? 'Hide Downlinks' : 'Show Downlinks';
    }
  }

  updateTelemetry() {
    const tecEl = document.getElementById('telemetry-tec');
    const s4El = document.getElementById('telemetry-s4');
    if (tecEl) {
      const jitter = (Math.sin(this.state.time * 2) * 1.5).toFixed(1);
      const val = (this.state.baseTec + parseFloat(jitter)).toFixed(1);
      tecEl.textContent = `${val} TECU`;
    }
    if (s4El) {
      const jitter = (Math.cos(this.state.time * 3) * 0.02).toFixed(2);
      const val = Math.max(0.02, (this.state.s4Index + parseFloat(jitter))).toFixed(2);
      s4El.textContent = `${val} (${val > 0.4 ? 'Severe Scintillation' : 'Normal'})`;
    }
  }

  draw() {
    this.ctx.clearRect(0, 0, this.width, this.height);
    
    // Background Space Grid
    this.drawSpaceBackground();
    
    // Ionosphere Shell Layer
    this.drawIonosphere();
    
    // Earth Globe
    this.drawEarth();
    
    // Ground Station (Zaria)
    const stationPos = this.drawGroundStation();
    
    // Orbit Rings & Satellites
    this.drawSatellites(stationPos);
  }

  drawSpaceBackground() {
    // Subtle star dots
    this.ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    const count = 30;
    for (let i = 0; i < count; i++) {
      const x = ((i * 137.5) % this.width);
      const y = ((i * 243.1) % this.height);
      this.ctx.beginPath();
      this.ctx.arc(x, y, (i % 3 === 0 ? 1.5 : 0.8), 0, Math.PI * 2);
      this.ctx.fill();
    }
  }

  drawEarth() {
    const r = this.earthRadius;
    
    // Earth atmosphere outer rim
    const atmGrad = this.ctx.createRadialGradient(this.cx, this.cy, r * 0.8, this.cx, this.cy, r * 1.15);
    atmGrad.addColorStop(0, 'rgba(56, 189, 248, 0.15)');
    atmGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
    this.ctx.fillStyle = atmGrad;
    this.ctx.beginPath();
    this.ctx.arc(this.cx, this.cy, r * 1.15, 0, Math.PI * 2);
    this.ctx.fill();
    
    // Earth Body
    const globeGrad = this.ctx.createRadialGradient(this.cx - r * 0.3, this.cy - r * 0.3, r * 0.1, this.cx, this.cy, r);
    globeGrad.addColorStop(0, '#1e3a8a');
    globeGrad.addColorStop(0.6, '#0f172a');
    globeGrad.addColorStop(1, '#020617');
    
    this.ctx.fillStyle = globeGrad;
    this.ctx.beginPath();
    this.ctx.arc(this.cx, this.cy, r, 0, Math.PI * 2);
    this.ctx.fill();
    
    this.ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
    this.ctx.lineWidth = 1.5;
    this.ctx.stroke();
    
    // Lat / Long Grid curves on Earth
    this.ctx.strokeStyle = 'rgba(56, 189, 248, 0.15)';
    this.ctx.lineWidth = 1;
    
    // Equator line
    this.ctx.beginPath();
    this.ctx.ellipse(this.cx, this.cy, r, r * 0.35, 0, 0, Math.PI * 2);
    this.ctx.stroke();
    
    // Meridian
    this.ctx.beginPath();
    this.ctx.ellipse(this.cx, this.cy, r * 0.45, r, 0, 0, Math.PI * 2);
    this.ctx.stroke();
    
    // Continent representation (Stylized Africa Outline node)
    this.ctx.fillStyle = 'rgba(52, 211, 153, 0.35)';
    this.ctx.beginPath();
    this.ctx.arc(this.cx - 8, this.cy - 12, r * 0.38, 0, Math.PI * 2);
    this.ctx.fill();
  }

  drawIonosphere() {
    const r = this.earthRadius * 1.38;
    const thickness = this.earthRadius * 0.18;
    const waveCount = 18;
    
    this.ctx.save();
    
    // Storm plasma color vs quiet plasma
    const storm = this.state.stormMode;
    const colorStart = storm ? 'rgba(239, 68, 68, 0.35)' : 'rgba(14, 165, 233, 0.25)';
    const colorMid = storm ? 'rgba(245, 158, 11, 0.45)' : 'rgba(56, 189, 248, 0.3)';
    const colorEnd = 'rgba(0, 0, 0, 0)';
    
    // Dynamic TEC Wave Ripple
    this.ctx.beginPath();
    for (let i = 0; i <= 360; i += 4) {
      const angle = (i * Math.PI) / 180;
      const ripple = Math.sin(angle * (storm ? 8 : 4) + this.state.time * 2) * (storm ? 8 : 3);
      const rad = r + ripple;
      const x = this.cx + Math.cos(angle) * rad;
      const y = this.cy + Math.sin(angle) * rad;
      if (i === 0) this.ctx.moveTo(x, y);
      else this.ctx.lineTo(x, y);
    }
    this.ctx.closePath();
    this.ctx.strokeStyle = storm ? 'rgba(245, 158, 11, 0.8)' : 'rgba(56, 189, 248, 0.6)';
    this.ctx.lineWidth = storm ? 2.5 : 1.5;
    this.ctx.setLineDash([4, 4]);
    this.ctx.stroke();
    this.ctx.setLineDash([]);
    
    // Ionosphere Label
    this.ctx.fillStyle = storm ? '#fca5a5' : '#7dd3fc';
    this.ctx.font = '10px JetBrains Mono, monospace';
    this.ctx.fillText(storm ? 'Ionospheric F2 Layer [High TEC Fluctuation]' : 'Ionosphere F2 Layer (~350 km Altitude)', this.cx - 95, this.cy - r - 8);
    
    this.ctx.restore();
  }

  drawGroundStation() {
    const angle = -Math.PI * 0.45; // Top-right on Earth's surface
    const x = this.cx + Math.cos(angle) * (this.earthRadius - 2);
    const y = this.cy + Math.sin(angle) * (this.earthRadius - 2);
    
    // Pulsing GNSS Antenna Base
    this.ctx.fillStyle = '#34d399';
    this.ctx.beginPath();
    this.ctx.arc(x, y, 4, 0, Math.PI * 2);
    this.ctx.fill();
    
    // Antenna Mast
    this.ctx.strokeStyle = '#34d399';
    this.ctx.lineWidth = 2;
    this.ctx.beginPath();
    this.ctx.moveTo(x, y);
    this.ctx.lineTo(x + 6, y - 8);
    this.ctx.stroke();
    
    // Station Marker Tag
    this.ctx.fillStyle = '#ffffff';
    this.ctx.font = 'bold 10px Inter, sans-serif';
    this.ctx.fillText('📍 ABU Zaria GNSS Station', x + 10, y - 6);
    
    return { x: x + 6, y: y - 8 };
  }

  drawSatellites(stationPos) {
    const scale = this.earthRadius / 65;
    
    this.satellites.forEach(sat => {
      // Update orbital position
      sat.angle += sat.speed * this.state.speed * 0.2;
      const orbitR = sat.orbitRadius * scale * 0.85;
      
      // Draw Orbit Track
      this.ctx.beginPath();
      this.ctx.arc(this.cx, this.cy, orbitR, 0, Math.PI * 2);
      this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)';
      this.ctx.lineWidth = 1;
      this.ctx.stroke();
      
      // Satellite coordinates
      const satX = this.cx + Math.cos(sat.angle) * orbitR;
      const satY = this.cy + Math.sin(sat.angle) * orbitR;
      
      // Draw Downlink Microwave Signal Ray
      if (this.state.showSignals) {
        this.ctx.save();
        this.ctx.beginPath();
        this.ctx.moveTo(satX, satY);
        this.ctx.lineTo(stationPos.x, stationPos.y);
        
        // Ray styling: straight or scintillating if storm
        if (this.state.stormMode) {
          this.ctx.strokeStyle = 'rgba(245, 158, 11, 0.45)';
          this.ctx.setLineDash([3, 5]);
        } else {
          this.ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
          this.ctx.setLineDash([2, 4]);
        }
        this.ctx.lineWidth = 1.2;
        this.ctx.stroke();
        this.ctx.restore();
      }
      
      // Draw Satellite Icon Body
      this.ctx.save();
      this.ctx.translate(satX, satY);
      this.ctx.rotate(sat.angle + Math.PI / 2);
      
      // Solar panels
      this.ctx.fillStyle = '#0284c7';
      this.ctx.fillRect(-10, -2, 6, 4);
      this.ctx.fillRect(4, -2, 6, 4);
      
      // Satellite Core
      this.ctx.fillStyle = sat.color;
      this.ctx.fillRect(-3, -3, 6, 6);
      
      // Halo glow
      this.ctx.beginPath();
      this.ctx.arc(0, 0, 5, 0, Math.PI * 2);
      this.ctx.strokeStyle = sat.color;
      this.ctx.lineWidth = 1;
      this.ctx.stroke();
      
      this.ctx.restore();
      
      // Satellite Label
      this.ctx.fillStyle = 'rgba(226, 232, 240, 0.85)';
      this.ctx.font = '9px JetBrains Mono, monospace';
      this.ctx.fillText(sat.id, satX + 8, satY - 6);
    });
  }

  animate() {
    this.state.time += 0.02 * this.state.speed;
    this.updateTelemetry();
    this.draw();
    requestAnimationFrame(() => this.animate());
  }
}

// Instantiate simulation when DOM ready
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('orbit-canvas')) {
    window.gnssSim = new GNSSIonosphereSim('orbit-canvas');
  }
});
