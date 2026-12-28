import { useApp, waLink } from "../lib/data";
import { useI18n } from "../lib/i18n";

const PLANS = [
  { en: "Monthly", ur: "ماہانہ" }, { en: "4 months", ur: "4 ماہ" },
  { en: "6 months", ur: "6 ماہ" }, { en: "Yearly", ur: "سالانہ" },
];

/** Subscription plans, quoted on WhatsApp. */
export default function Plans() {
  const { pick } = useI18n();
  const { settings } = useApp();
  return (
    <div className="svc-group">
      <h2 className="svc-group-title"><span>🗓️</span> {pick("Subscription plans", "سبسکرپشن پلان")}</h2>
      <p className="muted">{pick("Regular service on a plan that suits you. Choose one to ask for a price on WhatsApp.", "اپنی سہولت کے مطابق پلان پر باقاعدہ سروس۔ قیمت پوچھنے کے لیے واٹس ایپ پر پلان منتخب کریں۔")}</p>
      <div className="plan-row">
        {PLANS.map((p) => (
          <a key={p.en} href={waLink(settings.whatsapp, `Assalam o Alaikum GharCare, I want a subscription plan: ${p.en}. Please tell me the price.`)}
            target="_blank" rel="noreferrer" className="btn btn-ghost">{pick(p.en, p.ur)}</a>
        ))}
      </div>
    </div>
  );
}
