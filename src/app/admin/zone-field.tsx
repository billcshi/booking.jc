import { useI18n } from "../locale-provider";

export default function ZoneField({ value, fallback, home = false }: {
  value?: string | null; fallback: string; home?: boolean;
}) {
  const en = useI18n().locale === "en";
  const label = home ? (en ? "Default time zone" : "默认时区") : (en ? "Trip time zone" : "行程时区");
  const inherit = home ? (en ? "Installation" : "初始化设置") : (en ? "Use default" : "跟随默认");
  const zones = new Set(["UTC", "America/Los_Angeles", "America/New_York", fallback,
    ...(value ? [value] : []), ...Intl.supportedValuesOf("timeZone")]);
  return <label>{label}
    <select name="time_zone" defaultValue={value ?? ""}>
      <option value="">{inherit} · {fallback}</option>
      {Array.from(zones).map(zone => <option key={zone} value={zone}>{zone}</option>)}
    </select>
  </label>;
}
