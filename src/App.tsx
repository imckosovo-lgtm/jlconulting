import { useState } from 'react';
import { useLang } from './hooks/useLang';
import { useScrollReveal } from './hooks/useScrollReveal';
import { useChatbot } from './hooks/useChatbot';

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LogoBanner } from './components/LogoBanner';
import { Mission } from './components/Mission';
import { Markets } from './components/Markets';
import { Services } from './components/Services';
import { Innovations } from './components/Innovations';
import { HybridPower } from './components/HybridPower';
import { Mandates } from './components/Mandates';
import { Sachwerte } from './components/Sachwerte';
import { WhyUs } from './components/WhyUs';
import { Founder } from './components/Founder';
import { Contact } from './components/Contact';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { AccessibilityWidget } from './components/AccessibilityWidget';
import { CookieNotice } from './components/CookieNotice';
import { Modal } from './components/Modal';
import { Impressum } from './components/Impressum';
import { Privacy } from './components/Privacy';
import { Chatbot } from './components/Chatbot';

export default function App() {
  const { lang, setLang, t } = useLang();
  useScrollReveal(lang);

  const [impressumOpen, setImpressumOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const chat = useChatbot(
    lang,
    t.botWelcome,
    {
      drone: t.botReplyDrone,
      gold: t.botReplyGold,
      kraftstoff: t.botReplyKraftstoff,
      expansion: t.botReplyExpansion,
      call: t.botReplyCall,
      unknown: t.botReplyUnknown,
    },
  );

  return (
    <div className="min-h-screen bg-bg text-ink transition-all duration-300">
      <Navbar
        lang={lang}
        onLangChange={setLang}
        t={{
          navHome: t.navHome,
          navWerte: t.navWerte,
          navMaerkte: t.navMaerkte,
          navServices: t.navServices,
          navInnovations: t.navInnovations,
          navHybrid: t.navHybrid,
          mandatesNav: t.mandatesNav,
          navAdGreen: t.navAdGreen,
          navExpertise: t.navExpertise,
          navContact: t.navContact,
          brandTagline: t.brandTagline,
        }}
      />

      <main id="main">
        <LogoBanner />
        <Hero
          lang={lang}
          t={{
            heroMeta: t.heroMeta,
            heroTitle: t.heroTitle,
            heroSubtitle: t.heroSubtitle,
            heroSlogan: t.heroSlogan,
            heroQuote: t.heroQuote,
            ctaButton: t.ctaButton,
            learnMore: t.learnMore,
            missionP1: t.missionP1,
          }}
        />
        <Mission
          t={{
            missionTag: t.missionTag,
            missionTitle: t.missionTitle,
            missionSubtitle: t.missionSubtitle,
            missionP2: t.missionP2,
            val1Title: t.val1Title,
            val1Desc: t.val1Desc,
            val2Title: t.val2Title,
            val2Desc: t.val2Desc,
            val3Title: t.val3Title,
            val3Desc: t.val3Desc,
          }}
        />
        <Markets
          t={{
            marketsTag: t.marketsTag,
            marketsTitle: t.marketsTitle,
            marketsSubtitle: t.marketsSubtitle,
            marketDachTitle: t.marketDachTitle,
            marketDachDesc: t.marketDachDesc,
            marketDubaiTitle: t.marketDubaiTitle,
            marketDubaiDesc: t.marketDubaiDesc,
            marketKosovoTitle: t.marketKosovoTitle,
            marketKosovoDesc: t.marketKosovoDesc,
          }}
        />
        <Services
          t={{
            servicesTag: t.servicesTag,
            servicesTitle: t.servicesTitle,
            servicesSub: t.servicesSub,
            s1Label: t.s1Label,
            s1Title: t.s1Title,
            s1Desc: t.s1Desc,
            s1Bullet1: t.s1Bullet1,
            s1Bullet2: t.s1Bullet2,
            s1Bullet3: t.s1Bullet3,
            s1LabelMore: t.s1LabelMore,
            s2Label: t.s2Label,
            s2Title: t.s2Title,
            s2Desc: t.s2Desc,
            s2Bullet1: t.s2Bullet1,
            s2Bullet2: t.s2Bullet2,
            s2Bullet3: t.s2Bullet3,
            s2LabelMore: t.s2LabelMore,
            s3Label: t.s3Label,
            s3Title: t.s3Title,
            s3Desc: t.s3Desc,
            s3Bullet1: t.s3Bullet1,
            s3Bullet2: t.s3Bullet2,
            s3Bullet3: t.s3Bullet3,
            s3LabelMore: t.s3LabelMore,
            s4Label: t.s4Label,
            s4Title: t.s4Title,
            s4Desc: t.s4Desc,
            s4Bullet1: t.s4Bullet1,
            s4Bullet2: t.s4Bullet2,
            s4Bullet3: t.s4Bullet3,
            s4LabelMore: t.s4LabelMore,
          }}
        />
        <Innovations
          lang={lang}
          t={{
            innovTag: t.innovTag,
            innovTitle: t.innovTitle,
            innovSubtitle: t.innovSubtitle,
            innov1Tag: t.innov1Tag,
            innov1Title: t.innov1Title,
            innov1Sub: t.innov1Sub,
            innov1Desc: t.innov1Desc,
            innov1DetailTitle: t.innov1DetailTitle,
            innov1DetailDesc: t.innov1DetailDesc,
            innov1Footer: t.innov1Footer,
            innov2Tag: t.innov2Tag,
            innov2Title: t.innov2Title,
            innov2Sub: t.innov2Sub,
            innov2Desc: t.innov2Desc,
            innov2DetailTitle: t.innov2DetailTitle,
            innov2DetailDesc: t.innov2DetailDesc,
            innov2Footer: t.innov2Footer,
            innov3Tag: t.innov3Tag,
            innov3Title: t.innov3Title,
            innov3Sub: t.innov3Sub,
            innov3Desc: t.innov3Desc,
            innov3DetailTitle: t.innov3DetailTitle,
            innov3DetailDesc: t.innov3DetailDesc,
            innov3Footer: t.innov3Footer,
          }}
        />
        <HybridPower
          t={{
            hybridTag: t.hybridTag,
            hybridTitle: t.hybridTitle,
            hybridSubtitle: t.hybridSubtitle,
            hybridDesc: t.hybridDesc,
            hybridUspTitle: t.hybridUspTitle,
            hybridUsp1Title: t.hybridUsp1Title,
            hybridUsp1Desc: t.hybridUsp1Desc,
            hybridUsp2Title: t.hybridUsp2Title,
            hybridUsp2Desc: t.hybridUsp2Desc,
            hybridUsp3Title: t.hybridUsp3Title,
            hybridUsp3Desc: t.hybridUsp3Desc,
            hybridSectorDC: t.hybridSectorDC,
            hybridSectorDCDec: t.hybridSectorDCDec,
            hybridSectorHC: t.hybridSectorHC,
            hybridSectorHCDec: t.hybridSectorHCDec,
            hybridSectorMfg: t.hybridSectorMfg,
            hybridSectorMfgDec: t.hybridSectorMfgDec,
            hybridSpecsTitle: t.hybridSpecsTitle,
            hybridTableModel: t.hybridTableModel,
            hybridTableCapacity: t.hybridTableCapacity,
            hybridTableOutput: t.hybridTableOutput,
            hybridTableAmps: t.hybridTableAmps,
            hybridTableWeight: t.hybridTableWeight,
            hybridTableDim: t.hybridTableDim,
            hybridTableConfig: t.hybridTableConfig,
          }}
        />
        <Mandates
          t={{
            mandatesTag: t.mandatesTag,
            mandatesTitle: t.mandatesTitle,
            mandatesSubtitle: t.mandatesSubtitle,
            mandateDroneClient: t.mandateDroneClient,
            mandateDroneTitle: t.mandateDroneTitle,
            mandateDroneDesc: t.mandateDroneDesc,
            mandateDroneTrack1Name: t.mandateDroneTrack1Name,
            mandateDroneTrack1Desc: t.mandateDroneTrack1Desc,
            mandateDroneTrack2Name: t.mandateDroneTrack2Name,
            mandateDroneTrack2Desc: t.mandateDroneTrack2Desc,
            mandateDroneValueName: t.mandateDroneValueName,
            mandateDroneValueDesc: t.mandateDroneValueDesc,
            mandateGoldClient: t.mandateGoldClient,
            mandateGoldTitle: t.mandateGoldTitle,
            mandateGoldDesc: t.mandateGoldDesc,
            mandateGoldLoiBadge: t.mandateGoldLoiBadge,
            mandateGoldBrokerTrust: t.mandateGoldBrokerTrust,
            loiRefNumVal: t.loiRefNumVal,
            loiDate: t.loiDate,
            loiDateVal: t.loiDateVal,
            loiCommodity: t.loiCommodity,
            loiCommodityVal: t.loiCommodityVal,
            loiPurity: t.loiPurity,
            loiPurityVal: t.loiPurityVal,
            loiQuantity: t.loiQuantity,
            loiQuantityVal: t.loiQuantityVal,
            loiDuration: t.loiDuration,
            loiDurationVal: t.loiDurationVal,
            loiPrice: t.loiPrice,
            loiPriceVal: t.loiPriceVal,
            loiTerms: t.loiTerms,
            loiTermsVal: t.loiTermsVal,
            loiPayment: t.loiPayment,
            loiPaymentVal: t.loiPaymentVal,
            loiDestination: t.loiDestination,
            loiDestinationVal: t.loiDestinationVal,
            loiValidation: t.loiValidation,
            loiValidationVal: t.loiValidationVal,
          }}
        />
        <Sachwerte
          t={{
            adgreenTag: t.adgreenTag,
            adgreenTitle: t.adgreenTitle,
            adgreenSubtitle: t.adgreenSubtitle,
            adgreenBlockTag: t.adgreenBlockTag,
            adgreenBlockTitle: t.adgreenBlockTitle,
            adgreenBlockSub: t.adgreenBlockSub,
            adgreenBlockDesc: t.adgreenBlockDesc,
            adgreenUsp1: t.adgreenUsp1,
            adgreenUsp2: t.adgreenUsp2,
            adgreenUsp3: t.adgreenUsp3,
            adgreenUsp4: t.adgreenUsp4,
            adgreenUsp5: t.adgreenUsp5,
            adgreenCertTitle: t.adgreenCertTitle,
            adgreenCertDesc: t.adgreenCertDesc,
            adgreenPhase1_Title: t.adgreenPhase1_Title,
            adgreenPhase1_Desc: t.adgreenPhase1_Desc,
            adgreenPhase2_Title: t.adgreenPhase2_Title,
            adgreenPhase2_Desc: t.adgreenPhase2_Desc,
            adgreenPhase3_Title: t.adgreenPhase3_Title,
            adgreenPhase3_Desc: t.adgreenPhase3_Desc,
            adgreenBlockFooter: t.adgreenBlockFooter,
            dubaiBlockTag: t.dubaiBlockTag,
            dubaiBlockTitle: t.dubaiBlockTitle,
            dubaiBlockSub: t.dubaiBlockSub,
            dubaiBlockDesc: t.dubaiBlockDesc,
            dubaiStep1Title: t.dubaiStep1Title,
            dubaiStep1Desc: t.dubaiStep1Desc,
            dubaiStep2Title: t.dubaiStep2Title,
            dubaiStep2Desc: t.dubaiStep2Desc,
            dubaiStep3Title: t.dubaiStep3Title,
            dubaiStep3Desc: t.dubaiStep3Desc,
            dubaiTaxText: t.dubaiTaxText,
            dubaiFooter: t.dubaiFooter,
          }}
        />
        <WhyUs
          t={{
            whyTag: t.whyTag,
            whyTitle: t.whyTitle,
            why1Title: t.why1Title,
            why1Desc: t.why1Desc,
            why2Title: t.why2Title,
            why2Desc: t.why2Desc,
            why3Title: t.why3Title,
            why3Desc: t.why3Desc,
            why4Title: t.why4Title,
            why4Desc: t.why4Desc,
            skillsTitle: t.skillsTitle,
            skill1Name: t.skill1Name,
            skill2Name: t.skill2Name,
            skill3Name: t.skill3Name,
            skill4Name: t.skill4Name,
            skillsFooter: t.skillsFooter,
          }}
        />
        <Founder
          t={{
            founderQuote: t.founderQuote,
            founderName: t.founderName,
            founderRole: t.founderRole,
          }}
        />
        <FAQ
          t={{
            faqTag: t.faqTag,
            faqTitle: t.faqTitle,
            faqSubtitle: t.faqSubtitle,
            faq1Q: t.faq1Q,
            faq1A: t.faq1A,
            faq2Q: t.faq2Q,
            faq2A: t.faq2A,
            faq3Q: t.faq3Q,
            faq3A: t.faq3A,
            faq4Q: t.faq4Q,
            faq4A: t.faq4A,
            faq5Q: t.faq5Q,
            faq5A: t.faq5A,
          }}
        />
        <Contact
          lang={lang}
          t={{
            contactLeftText: t.contactLeftText,
            contactTitle: t.contactTitle,
            formName: t.formName,
            formEmail: t.formEmail,
            formPhone: t.formPhone,
            formMsg: t.formMsg,
            formGdprCheck: t.formGdprCheck,
            formSubmit: t.formSubmit,
            formSending: t.formSending,
            dbModeLive: t.dbModeLive,
            dbModeDemo: t.dbModeDemo,
            errName: t.errName,
            errEmail: t.errEmail,
            errMessage: t.errMessage,
            errGdpr: t.errGdpr,
            toastSuccessTitle: t.toastSuccessTitle,
            toastErrorTitle: t.toastErrorTitle,
          }}
        />
      </main>

      <Footer
        lang={lang}
        t={{
          footerDisclaimer: t.footerDisclaimer,
          navHome: t.navHome,
          navWerte: t.navWerte,
          navServices: t.navServices,
          mandatesNav: t.mandatesNav,
          navAdGreen: t.navAdGreen,
          legalTitle: t.legalTitle,
          privacyTitle: t.privacyTitle,
        }}
        onOpenImpressum={() => setImpressumOpen(true)}
        onOpenPrivacy={() => setPrivacyOpen(true)}
      />

      <AccessibilityWidget
        lang={lang}
        t={{
          accessibilityTitle: t.accessibilityTitle,
          closeBtn: t.closeBtn,
          accessibilityOpenBtn: t.accessibilityOpenBtn,
          textScaleLabel: t.textScaleLabel,
          scaleNormal: t.scaleNormal,
          scaleLarge: t.scaleLarge,
          scaleXLarge: t.scaleXLarge,
          contrastLabel: t.contrastLabel,
          contrastDesc: t.contrastDesc,
          spacingLabel: t.spacingLabel,
          spacingDesc: t.spacingDesc,
        }}
      />

      <CookieNotice cookieNoticeText={t.cookieNoticeText} cookieDismiss={t.cookieDismiss} />

      {impressumOpen && (
        <Modal title={t.legalTitle} onClose={() => setImpressumOpen(false)}>
          <Impressum />
        </Modal>
      )}
      {privacyOpen && (
        <Modal title={t.privacyTitle} onClose={() => setPrivacyOpen(false)}>
          <Privacy />
        </Modal>
      )}

      <Chatbot
        open={chat.open}
        setOpen={chat.setOpen}
        messages={chat.messages}
        typing={chat.typing}
        unread={chat.unread}
        setUnread={chat.setUnread}
        input={chat.input}
        setInput={chat.setInput}
        onOption={chat.handleOption}
        onSubmit={chat.handleSubmit}
        t={{
          botTitle: t.botTitle,
          botStatus: t.botStatus,
          botOptionDrone: t.botOptionDrone,
          botOptionGold: t.botOptionGold,
          botOptionKraftstoff: t.botOptionKraftstoff,
          botOptionExpansion: t.botOptionExpansion,
          botOptionCall: t.botOptionCall,
          botInputPlaceholder: t.botInputPlaceholder,
          quickStartHeader: t.quickStartHeader,
        }}
      />
    </div>
  );
}