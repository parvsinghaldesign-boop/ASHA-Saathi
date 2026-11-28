/*
 * ASHA Saathi — microphone layer.
 *
 * Uses the browser's built-in speech recognition (Chrome / Edge, no API key),
 * set to Hindi (India) so Hindi, Hinglish and English all come through.
 * Also reads the microphone loudness to drive the live waveform.
 *
 * window.SaathiVoice.create({ lang, onFinal, onInterim, onUnclear, onState, onLevel })
 *   returns { start(), stop(), supported }
 */
(function (root) {
  "use strict";

  var Rec = root.SpeechRecognition || root.webkitSpeechRecognition;

  function create(opts) {
    var o = opts || {};
    var rec = null;
    var wanted = false;          // the ASHA wants the mic on
    var silentTimer = null;
    var audio = null;            // { ctx, stream, analyser, raf }

    function setState(s, detail) { if (o.onState) o.onState(s, detail || ""); }

    // ---- loudness meter for the waveform ----
    function startMeter() {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
        var AC = root.AudioContext || root.webkitAudioContext;
        if (!AC) return;
        var ctx = new AC();
        var src = ctx.createMediaStreamSource(stream);
        var an = ctx.createAnalyser();
        an.fftSize = 64;
        src.connect(an);
        var data = new Uint8Array(an.frequencyBinCount);
        audio = { ctx: ctx, stream: stream, analyser: an, raf: 0, last: 0 };
        var loop = function (ts) {
          if (!audio) return;
          audio.raf = requestAnimationFrame(loop);
          if (ts - audio.last < 110) return;   // ~9 updates a second is plenty
          audio.last = ts;
          an.getByteFrequencyData(data);
          var bars = [];
          for (var i = 0; i < 24; i++) bars.push(data[(i % data.length)] / 255);
          if (o.onLevel) o.onLevel(bars);
        };
        audio.raf = requestAnimationFrame(loop);
      }).catch(function () { /* the meter is decoration; recognition still works */ });
    }
    function stopMeter() {
      if (!audio) return;
      cancelAnimationFrame(audio.raf);
      audio.stream.getTracks().forEach(function (t) { t.stop(); });
      try { audio.ctx.close(); } catch (e) { /* ignore */ }
      audio = null;
      if (o.onLevel) o.onLevel(null);
    }

    // If nothing usable is heard for a while, tell the ASHA.
    function armSilence() {
      clearTimeout(silentTimer);
      silentTimer = setTimeout(function () { if (wanted && o.onUnclear) o.onUnclear("silence"); }, 12000);
    }

    function build() {
      var r = new Rec();
      r.lang = o.lang || "hi-IN";
      r.continuous = true;
      r.interimResults = true;
      r.maxAlternatives = 1;
      r.onstart = function () { setState("listening"); armSilence(); };
      r.onresult = function (ev) {
        var interim = "";
        for (var i = ev.resultIndex; i < ev.results.length; i++) {
          var res = ev.results[i];
          var alt = res[0];
          if (res.isFinal) {
            armSilence();
            if (o.onFinal) o.onFinal(alt.transcript, alt.confidence);
          } else {
            interim += alt.transcript;
          }
        }
        if (o.onInterim) o.onInterim(interim);
      };
      r.onerror = function (ev) {
        if (ev.error === "no-speech") { if (o.onUnclear) o.onUnclear("no-speech"); return; }
        if (ev.error === "aborted") return;
        if (ev.error === "not-allowed" || ev.error === "service-not-allowed") {
          wanted = false;
          setState("error", "Microphone permission was blocked. Allow the mic in the address bar and try again.");
          return;
        }
        if (ev.error === "network") {
          setState("error", "Speech service is unreachable. Check the internet, or use the demo conversation.");
          return;
        }
        setState("error", "Microphone error: " + ev.error);
      };
      // Chrome stops after a pause; restart quietly while the ASHA still wants it.
      r.onend = function () {
        if (wanted) { try { r.start(); } catch (e) { /* already starting */ } }
        else setState("idle");
      };
      return r;
    }

    return {
      supported: !!Rec,
      start: function () {
        if (!Rec) { setState("error", "Live listening needs Chrome or Edge. The demo conversation still works."); return; }
        wanted = true;
        if (!rec) rec = build();
        try { rec.start(); } catch (e) { /* already running */ }
        startMeter();
      },
      stop: function () {
        wanted = false;
        clearTimeout(silentTimer);
        if (rec) { try { rec.stop(); } catch (e) { /* ignore */ } }
        stopMeter();
        setState("idle");
      }
    };
  }

  root.SaathiVoice = { create: create, supported: !!Rec };
})(window);
