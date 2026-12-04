import { Fragment, useEffect } from "react";
import { initEffects } from "./effects.js";
import { LanguageProvider, useLanguage } from "@/lib/i18n";
import { AppModalProvider } from "@/components/RivoAppModal";
import RivoHero from "@/components/RivoHero";
import RivoMetrics from "@/components/RivoMetrics";
import RivoPendulumCard from "@/components/RivoPendulumCard";
// import EditorialColumnShowcase from "@/components/EditorialColumnShowcase";
import RivoCatalogShowcase from "@/components/RivoCatalogShowcase";
import RivoFaq from "@/components/RivoFaq";
import RivoFooter from "@/components/RivoFooter";

const ASTERISK_PATH =
  "M12 2.4c1.9 0 3.5 1.6 3.5 3.5 0 2.6-3.5 6.6-3.5 6.6s-3.5-4-3.5-6.6c0-1.9 1.6-3.5 3.5-3.5z";

function AsteriskPaths({ fill, rotationBase = 0 }) {
  return (
    <>
      {[0, 72, 144, 216, 288].map((deg) => (
        <path
          key={deg}
          d={ASTERISK_PATH}
          fill={fill}
          transform={`rotate(${deg + rotationBase} 12 12)`}
        />
      ))}
    </>
  );
}

function About() {
  const { t } = useLanguage();

  return (
    <section className="about" id="about">
      <div className="about-split">
        <div className="about-left">
          <div className="about-copy">
            <p className="about-pill">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="pill-asterisk">
                <g fill="#1ce03b">
                  <AsteriskPaths fill="#1ce03b" />
                </g>
              </svg>
              {t.about.pill}
            </p>

            <h2 className="statement statement-split" id="statement">
              <span className="tile-row" aria-hidden="true">
                <span className="tile tile-a">
                  <svg viewBox="0 0 24 24"><g fill="#f6f4f0"><AsteriskPaths fill="#f6f4f0" /></g></svg>
                </span>
                <span className="tile tile-b">
                  <svg viewBox="0 0 24 24"><g fill="#f6f4f0"><AsteriskPaths fill="#f6f4f0" /></g></svg>
                </span>
                <span className="tile tile-c">
                  <svg viewBox="0 0 24 24"><g fill="#171412"><AsteriskPaths fill="#171412" /></g></svg>
                </span>
              </span>
              {t.about.words.map((word, index) => (
                <Fragment key={`${word}-${index}`}>
                  {" "}
                  <span className="w">{word}</span>
                </Fragment>
              ))}
            </h2>
          </div>

          <dl className="stats stats-split" id="stats">
            <div className="stat">
              <dd className="stat-number" data-target="4" data-suffix={t.about.stats[0].suffix}>4{t.about.stats[0].suffix}</dd>
              <dt className="stat-label">{t.about.stats[0].label}</dt>
            </div>
            <div className="stat">
              <dd className="stat-number" data-target="0" data-suffix={t.about.stats[1].suffix}>0{t.about.stats[1].suffix}</dd>
              <dt className="stat-label">{t.about.stats[1].label}</dt>
            </div>
            <div className="stat">
              <dd className="stat-number" data-target="1" data-suffix={t.about.stats[2].suffix}>1{t.about.stats[2].suffix}</dd>
              <dt className="stat-label">{t.about.stats[2].label}</dt>
            </div>
          </dl>
        </div>

        <div className="about-right">
          <RivoPendulumCard />
        </div>
      </div>

      <div className="bronze" id="bronze">
        <span className="bronze-streak" id="bronzeStreak"></span>
      </div>

      {/* <div className="about-features-wrap">
        <EditorialColumnShowcase
          brandName="RIVO"
          taglineTop="One Platform"
          taglineBottom="Everything Delivered"
          headlineTop="FOOD, GROCERIES"
          headlineBottom="& LOGISTICS"
          ctaLabel="EXPLORE SERVICES"
          scrollHintLabel="Next service"
          autoCycle={true}
          cycleDuration={3500}
        />
      </div> */}

      <RivoCatalogShowcase />
    </section>
  );
}

function AppContent() {
  const { lang } = useLanguage();

  useEffect(() => {
    const cleanup = initEffects();
    return cleanup;
  }, [lang]);

  return (
    <div className="page">
      <RivoHero />
      <RivoMetrics />
      <About />
      <RivoFaq />
      <RivoFooter />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppModalProvider>
        <AppContent />
      </AppModalProvider>
    </LanguageProvider>
  );
}
