export function hasCameraSupport(
  mediaDevices: Pick<MediaDevices, "getUserMedia"> | undefined,
  mediaRecorder: typeof MediaRecorder | undefined
): boolean {
  return Boolean(mediaDevices?.getUserMedia && mediaRecorder);
}

export function cameraStatusCopy(supported: boolean, zh: boolean): string {
  if (!supported) {
    return zh
      ? "当前浏览器不支持摄像头或视频录制。"
      : "This browser does not support camera capture or video recording.";
  }
  return zh
    ? "点击按钮后，系统会在受信任的宿主页中请求摄像头和麦克风权限。"
    : "The system asks for camera and microphone permission from the trusted host page after you click the button.";
}
