import { useEffect, useState } from "react";
import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { CopyButton } from "../../plugin-runtime/ui";
import { formatMs } from "./logic";

export default function ChronometerTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const [running, setRunning] = useState(false);
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    if (!running) return;
    let previous = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const delta = now - previous;
      previous = now;
      setCounter((value) => value + delta);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running]);

  const formatted = formatMs(counter);
  return (
    <div className="panel mx-auto max-w-2xl space-y-6 p-8 text-center">
      <div className="rounded-2xl bg-slate-950 px-5 py-8 font-mono text-5xl font-semibold tracking-wider text-white">
        {formatted}
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        {running ? (
          <button type="button" className="button-primary !bg-amber-600" onClick={() => setRunning(false)}>
            {zh ? "暂停" : "Stop"}
          </button>
        ) : (
          <button type="button" className="button-primary" onClick={() => setRunning(true)}>
            {zh ? "开始" : "Start"}
          </button>
        )}
        <button
          type="button"
          className="button-secondary"
          onClick={() => {
            setRunning(false);
            setCounter(0);
          }}
        >
          {zh ? "重置" : "Reset"}
        </button>
        <CopyButton value={formatted} label={copy.copy} />
      </div>
    </div>
  );
}
