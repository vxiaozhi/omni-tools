import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { SimpleTextTool } from "../_shared/SimpleTextTool";
import { convertDockerRun } from "./logic";

export default function DockerRunToDockerComposeConverterTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  return (
    <SimpleTextTool
      initial={{
        input:
          "docker run -p 80:80 -v /var/run/docker.sock:/tmp/docker.sock:ro --restart always --log-opt max-size=1g nginx"
      }}
      inputKey="input"
      transform={(state) => {
        const result = convertDockerRun(state.input);
        if (result.errors.length) return { ok: false, error: result.errors.join("\n") };
        return { ok: true, value: result.yaml };
      }}
      inputLabel={zh ? "docker run 命令" : "Your docker run command"}
      outputLabel={zh ? "Docker Compose" : "Docker Compose"}
      copyLabel={copy.copy}
      downloadLabel={copy.download}
      filename={() => "docker-compose.yml"}
      downloadMimeType="application/yaml"
      rows={5}
    />
  );
}
