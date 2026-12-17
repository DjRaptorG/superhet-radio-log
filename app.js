(function () {
  var osc = document.getElementById("osc");
  var sig = document.getElementById("sig");
  var canvas = document.getElementById("wave");
  var ctx = canvas.getContext("2d");
  var sigOut = document.getElementById("sigOut");
  var oscOut = document.getElementById("oscOut");
  var ifOut = document.getElementById("ifOut");
  var status = document.getElementById("status");

  var IF = 455;

  function draw() {
    var s = parseInt(sig.value, 10);
    var o = parseInt(osc.value, 10);
    var beat = Math.abs(o - s);

    sigOut.textContent = s + " kHz";
    oscOut.textContent = o + " kHz";
    ifOut.textContent = beat + " kHz";

    // whistle steadiness: the beat is steady when it sits on the IF
    var diff = Math.abs(beat - IF);
    if (diff === 0) {
      status.textContent = "whistle: steady. the station is on the IF.";
    } else if (diff < 20) {
      status.textContent = "whistle: close. nudge the oscillator a little.";
    } else {
      status.textContent = "whistle: drifting. the station is off the IF by " + diff + " kHz.";
    }

    var w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // grid lines
    ctx.strokeStyle = "rgba(0,240,255,0.08)";
    ctx.lineWidth = 1;
    for (var x = 0; x < w; x += 40) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }

    function bar(freq, color, label) {
      var px = ((freq - 1000) / 1000) * (w - 40) + 20;
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 12;
      ctx.fillRect(px - 2, 20, 4, h - 40);
      ctx.shadowBlur = 0;
      ctx.font = "12px 'IBM Plex Mono', monospace";
      ctx.fillText(label, px + 6, 34);
    }

    bar(s, "#00f0ff", "SIG");
    bar(o, "#ff2bd6", "OSC");

    // the beat: a sine wave at the IF frequency, drawn across the bottom
    var beatCycles = Math.max(1, Math.min(12, beat / 40));
    ctx.beginPath();
    ctx.strokeStyle = "#ffd166";
    ctx.lineWidth = 2;
    for (var i = 0; i <= w; i++) {
      var y = h * 0.78 + Math.sin((i / w) * Math.PI * 2 * beatCycles) * 14;
      if (i === 0) ctx.moveTo(i, y); else ctx.lineTo(i, y);
    }
    ctx.stroke();
  }

  osc.addEventListener("input", draw);
  sig.addEventListener("input", draw);
  draw();
})();
