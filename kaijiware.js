// kaijiware.js: host this file anywhere over https (a GitHub raw link works), paste the URL
// in the Script tab, press Load. Edit the file, press Load again. No rebuild, no re-signing.
//
// API (everything is main thread, bad addresses return null/false, nothing here can hook native code):
//   kw.log(text)                     kw.base()                  absolute address of the game image
//   kw.onFrame(fn)                   fn runs once per frame
//   kw.speed.set(x) / .enable(bool) / .get()
//   kw.noclip(bool)                  returns true if the hook is installed
//   kw.macro.record() / .play() / .stop() / .clear() / .time()  (seconds)
//   kw.mem.readU8/readU32/readF32/readPtr(addr)            -> number or null
//   kw.mem.writeU8/writeU32/writeF32(addr, value)          -> true/false
//   kw.call(rva, [args])             calls a function in the game, integer args only
//   kw.ui.addLabel(text) -> handle   kw.ui.setLabel(handle, text)
//   kw.ui.addCheck(title, fn(on))    kw.ui.addButton(title, fn)
//   kw.ui.addSlider(title, min, max, value, fn(v))

kw.log("script loaded, game base = 0x" + kw.base().toString(16));

kw.ui.addLabel("Speed presets");
[0.25, 0.5, 1.0, 1.5, 2.0].forEach(function (x) {
  kw.ui.addButton(x.toFixed(2) + "x", function () {
    kw.speed.set(x);
    kw.speed.enable(x !== 1.0);
  });
});

kw.ui.addCheck("Noclip", function (on) { kw.noclip(on); });

var clock = kw.ui.addLabel("macro time: 0.00s");
kw.onFrame(function () {
  kw.ui.setLabel(clock, "macro time: " + kw.macro.time().toFixed(2) + "s");
});

kw.ui.addSlider("Custom speed", 0.1, 3.0, 1.0, function (v) {
  kw.speed.set(v);
  kw.speed.enable(true);
});
