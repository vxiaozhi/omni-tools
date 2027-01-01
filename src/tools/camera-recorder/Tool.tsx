import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { CameraRecorderButton } from "../../plugin-runtime/ui";
import { cameraStatusCopy, hasCameraSupport } from "./logic";

export default function CameraRecorderTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const supported =
    typeof navigator !== "undefined" && typeof MediaRecorder !== "undefined"
      ? hasCameraSupport(navigator.mediaDevices, MediaRecorder)
      : false;

  return (
    <div className="panel mx-auto max-w-2xl space-y-5 p-8 text-center">
      <div className="space-y-2">
        <h2 className="text-xl font-bold">{zh ? "相机与屏幕录制" : "Camera recorder"}</h2>
        <p className="text-sm leading-6 text-slate-600">{cameraStatusCopy(supported, zh)}</p>
      </div>
      {supported ? (
        <div className="flex justify-center">
          <CameraRecorderButton
            label={zh ? "打开相机面板" : "Open camera panel"}
            idleLabel={zh ? "打开相机面板" : "Open camera panel"}
          />
        </div>
      ) : null}
      <p className="text-xs leading-5 text-slate-500">
        {zh
          ? "截图、录像、暂停和下载都由宿主页授予能力并完成，插件 iframe 不直接访问摄像头。"
          : "Screenshots, recording, pause and downloads are handled by the host with explicit capability grants; the plugin iframe never receives direct camera access."}
      </p>
      <span className="sr-only">{copy.input}</span>
    </div>
  );
}
