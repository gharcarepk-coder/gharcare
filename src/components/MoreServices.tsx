import { Link } from "react-router-dom";
import { useApp, waLink } from "../lib/data";
import { useI18n } from "../lib/i18n";
import { WaIcon } from "./Layout";

// Services quoted on WhatsApp because they have no fixed rate yet. Once a service with the
// same English name is added in Admin → Services & Rates, it is hidden here automatically.
type Extra = { icon: string; en: string; ur: string; den: string; dur: string };

const HOME: Extra[] = [
  { icon: "🌿", en: "Gardening (Mali)", ur: "باغبانی (مالی)", den: "A mali for your lawn, plants and garden.", dur: "لان، پودوں اور باغیچے کے لیے مالی۔" },
  { icon: "📦", en: "Home Shifting Labour", ur: "گھر شفٹنگ کے لیے مزدور", den: "Labour for loading, unloading and moving your household goods.", dur: "گھر کا سامان اٹھانے، لوڈ اور اَن لوڈ کرنے کے لیے مزدور۔" },
  { icon: "🚿", en: "Car & Bike Washing", ur: "گاڑی اور بائیک کی دھلائی", den: "Car and motorcycle washing.", dur: "گاڑی اور موٹر سائیکل کی دھلائی۔" },
  { icon: "🔥", en: "Welding", ur: "ویلڈنگ", den: "Welder for repair and fitting work.", dur: "مرمت اور فٹنگ کے کام کے لیے ویلڈر۔" },
  { icon: "🧱", en: "Mistri / Mazdoor", ur: "مستری / مزدور", den: "Mason and labour for small works.", dur: "چھوٹے کاموں کے لیے مستری اور مزدور۔" },
];
const BUSINESS: Extra[] = [
  { icon: "🪟", en: "Window Cleaning", ur: "کھڑکیوں کی صفائی", den: "For banks, offices and other buildings.", dur: "بینکوں، دفاتر اور دیگر عمارتوں کے لیے۔" },
  { icon: "🏢", en: "Office Deep Cleaning", ur: "دفتر کی گہری صفائی", den: "Corporate offices: tables, chairs, washrooms, windows, floors and more.", dur: "کارپوریٹ دفاتر: میزیں، کرسیاں، واش روم، کھڑکیاں، فرش اور بہت کچھ۔" },
  { icon: "🏋️", en: "Gym Deep Cleaning", ur: "جم کی گہری صفائی", den: "Workout machines, fans, floors and more.", dur: "ورزش کی مشینیں، پنکھے، فرش اور بہت کچھ۔" },
  { icon: "🏫", en: "Schools, Hotels & Factories", ur: "اسکول، ہوٹل اور فیکٹریاں", den: "Cleaning for schools, academies, hotels, apartments, factories and similar places.", dur: "اسکول، اکیڈمی، ہوٹل، اپارٹمنٹس، فیکٹریوں اور ایسی دیگر جگہوں کی صفائی۔" },
];
const PLANS = [
  { en: "Monthly", ur: "ماہانہ" }, { en: "4 months", ur: "4 ماہ" },
  { en: "6 months", ur: "6 ماہ" }, { en: "Yearly", ur: "سالانہ" },
];

function useExtras() {
  const { services, catalogReady } = useApp();
  const missing = (x: Extra) => !services.some((s) => s.name_en.trim().toLowerCase() === x.en.toLowerCase());
  return catalogReady ? { home: HOME.filter(missing), business: BUSINESS.filter(missing) } : { home: [], business: [] };
}

/** Small cards for the home page grid. */
export function MoreServiceCards() {
  const { pick } = useI18n();
  const { home, business } = useExtras();
  return (
    <>
      {[...home, ...business].map((x) => (
        <Link key={x.en} to="/services/" className="cat-card">
          <span className="cat-icon">{x.icon}</span>
          <b>{pick(x.en, x.ur)}</b>
        </Link>
      ))}
    </>
  );
}

/** Full groups for the Services page, with subscription plans. */
export default function MoreServices() {
  const { pick } = useI18n();
  const { settings } = useApp();
  const { home, business } = useExtras();
  const ask = (msg: string) => waLink(settings.whatsapp, `Assalam o Alaikum GharCare, ${msg}`);
  const group = (icon: string, title: string, list: Extra[]) => list.length > 0 && (
    <div className="svc-group">
      <h2 className="svc-group-title"><span>{icon}</span> {title}</h2>
      <div className="svc-grid">
        {list.map((x) => (
          <div key={x.en} className="svc-card">
            <div>
              <h3>{x.icon} {pick(x.en, x.ur)}</h3>
              <p className="muted">{pick(x.den, x.dur)}</p>
            </div>
            <div className="svc-foot">
              <div />
              <a href={ask(`I need: ${x.en}. Please tell me the price.`)} target="_blank" rel="noreferrer" className="btn btn-sm">
                <WaIcon /> {pick("Ask for price", "قیمت پوچھیں")}
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <>
      {group("🏡", pick("More home services", "گھر کی مزید خدمات"), home)}
      {group("🏢", pick("For offices & businesses", "دفاتر اور کاروبار کے لیے"), business)}
      <div className="svc-group">
        <h2 className="svc-group-title"><span>🗓️</span> {pick("Subscription plans", "سبسکرپشن پلان")}</h2>
        <p className="muted">{pick("Regular service on a plan that suits you. Choose one to ask for a price on WhatsApp.", "اپنی سہولت کے مطابق پلان پر باقاعدہ سروس۔ قیمت پوچھنے کے لیے واٹس ایپ پر پلان منتخب کریں۔")}</p>
        <div className="plan-row">
          {PLANS.map((p) => (
            <a key={p.en} href={ask(`I want a subscription plan: ${p.en}. Please tell me the price.`)} target="_blank" rel="noreferrer" className="btn btn-ghost">
              {pick(p.en, p.ur)}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
