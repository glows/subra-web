import { useEffect, useState } from "react";
import { Download } from "lucide-react";

interface Props {
  labelMac: string;
  labelWin: string;
  labelGeneric: string;
}

const RELEASES_URL = "https://github.com/glows/subra/releases/latest";

export default function DownloadButton({
  labelMac,
  labelWin,
  labelGeneric,
}: Props) {
  const [platform, setPlatform] = useState<"mac" | "win" | "other">("mac");
  const [version, setVersion] = useState("v1.1.0");

  useEffect(() => {
    const ua = navigator.userAgent.toLowerCase();
    if (ua.includes("win")) {
      setPlatform("win");
    } else if (ua.includes("mac")) {
      setPlatform("mac");
    } else {
      setPlatform("other");
    }

    fetch("https://api.github.com/repos/glows/subra/releases/latest")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.tag_name === "string" && data.tag_name) {
          setVersion(data.tag_name);
        }
      })
      .catch(() => {});
  }, []);

  const label =
    platform === "mac"
      ? labelMac
      : platform === "win"
        ? labelWin
        : labelGeneric;

  return (
    <a
      href={RELEASES_URL}
      target="_blank"
      rel="noreferrer"
      className="group inline-flex items-center gap-2.5 rounded-xl bg-amber-brand px-6 py-3.5 text-sm font-bold text-[#19140a] shadow-[0_8px_30px_rgba(229,169,60,0.28)] transition hover:bg-amber-bright active:scale-[0.99]"
    >
      <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
      <span>{label}</span>
      <span className="rounded-md bg-black/15 px-1.5 py-0.5 font-mono text-[11px] font-semibold">
        {version}
      </span>
    </a>
  );
}
