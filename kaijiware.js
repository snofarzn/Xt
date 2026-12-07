kw.log("script loaded");

kw.ui.addLabel("Speed presets");
[0.25, 0.5, 1.0, 1.5, 2.0].forEach(function (x) {
  kw.ui.addButton(x.toFixed(2) + "x", function () {
    kw.speed.set(x);
    kw.speed.enable(x !== 1.0);
  });
});

kw.ui.addCheck("Noclip", function (on) { kw.noclip(on); });

var frames = kw.ui.addLabel("macro frame: 0");
kw.onFrame(function () {
  kw.ui.setLabel(frames, "macro frame: " + kw.macro.frame());
});
