import { useState } from 'react'
import { Link } from 'react-router-dom'
import Page from '../components/Page.jsx'
import ServiceComparisonSlider from '../components/ServiceComparisonSlider.jsx'
import SitePageLayout from '../components/SitePageLayout.jsx'
import { homeServiceShowcases } from '../data/homeServiceShowcases.js'

const freeTrialSteps = [
  {
    title: 'Send a small RAW set',
    copy: 'Choose a few images that represent your usual lighting, colors, and client expectations.',
  },
  
]

const freeTrialPillars = [
  {
    label: 'Style Match',
    copy: 'We build the sample around your preferred color, retouching, and overall finishing style.',
  },
  {
    label: 'Clear Workflow',
    copy: 'You get a simple handoff and review process before committing to a full editing schedule.',
  },
  {
    label: 'Low-Risk Start',
    copy: 'Test the quality first, then decide when you are ready to send larger or recurring batches.',
  },
]

const whyChoosePoints = [
  {
    stat: 'Since 2017',
    title: 'Established Workflow',
    copy: 'A proven editing partner shaped by years of day-to-day production support for photographers.',
  },
  {
    stat: '35 Editors',
    title: 'Dedicated Team',
    copy: 'Enough editing capacity to support volume while keeping the work consistent and organized.',
  },
  {
    stat: 'Style Match',
    title: 'Consistent Results',
    copy: 'We follow your preferred look so every gallery, portrait, or product set feels cohesive.',
  },
  {
    stat: 'Fast TAT',
    title: 'Reliable Turnaround',
    copy: 'Delivery windows stay clear and practical, helping you plan client deadlines with confidence.',
  }
]

const audienceChips = [
  'Wedding photographers',
  'Portrait studios',
  'Beauty teams',
  'Ecommerce brands',
  'Real estate photographers',
  'Content creators',
]

export default function HomePage() {
  const [activeServiceId, setActiveServiceId] = useState(homeServiceShowcases[0].id)
  const [activeSampleIndex, setActiveSampleIndex] = useState(0)
  const [compareValue, setCompareValue] = useState(50)

  const activeService = homeServiceShowcases.find((service) => service.id === activeServiceId) ?? homeServiceShowcases[0]
  const activeSample = activeService.samples[activeSampleIndex] ?? activeService.samples[0]

  const handleServiceChange = (serviceId) => {
    setActiveServiceId(serviceId)
    setActiveSampleIndex(0)
    setCompareValue(50)
  }

  const handleSampleChange = (sampleIndex) => {
    setActiveSampleIndex(sampleIndex)
    setCompareValue(50)
  }

  return (
    <Page title="Hub PhoenixMedia Editors | Professional Photo & Video Editing Services">
      <div>
        <style>{`
          .hero-section {
            position: relative;
            overflow: hidden;
            display: flex;
            align-items: flex-start;
            padding: 0.75rem 0 2rem;
            background:
              radial-gradient(circle at 14% 18%, rgba(245, 147, 0, 0.16) 0%, rgba(245, 147, 0, 0) 34%),
              radial-gradient(circle at 82% 16%, rgba(17, 17, 17, 0.08) 0%, rgba(17, 17, 17, 0) 28%),
              linear-gradient(180deg, #fffaf3 0%, #ffffff 48%, #f5f2ec 100%);
          }
          .hero-section::before {
            content: '';
            position: absolute;
            top: -5rem;
            left: -5rem;
            width: 20rem;
            height: 20rem;
            border-radius: 999px;
            background: radial-gradient(circle, rgba(245, 147, 0, 0.22) 0%, rgba(245, 147, 0, 0) 72%);
            filter: blur(10px);
            animation: heroGlowDrift 11s ease-in-out infinite alternate;
            pointer-events: none;
          }
          .hero-section::after {
            content: '';
            position: absolute;
            right: -4rem;
            bottom: -5rem;
            width: 18rem;
            height: 18rem;
            border-radius: 999px;
            background: radial-gradient(circle, rgba(17, 17, 17, 0.1) 0%, rgba(17, 17, 17, 0) 72%);
            filter: blur(10px);
            animation: heroGlowDrift 14s ease-in-out infinite alternate-reverse;
            pointer-events: none;
          }
          .hero-copy-shell {
            position: relative;
            z-index: 1;
            width: 100%;
            margin: 0 auto;
          }
          .hero-copy-block {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: flex-start;
            gap: 0.65rem;
            text-align: center;
            animation: heroFadeUp 0.9s ease both;
          }
          .hero-company {
            margin: 0;
            color: #111111;
            font-size: 70px;
            font-weight: 700;
            line-height: 0.98;
            letter-spacing: -0.05em;
            text-wrap: balance;
          }
          .hero-headline {
            max-width: 64rem;
            margin: 0;
            color: #262626;
            font-size: 20px;
            font-weight: 600;
            line-height: 1.18;
            letter-spacing: -0.02em;
            text-wrap: balance;
          }
          .hero-description {
            max-width: 48rem;
            margin: 0;
            color: #5b5b5b;
            font-size: 14PX;
            line-height: 1.68;
            text-wrap: auto;
          }
          .hero-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 0.9rem;
            justify-content: center;
            align-items: center;
            margin-top: 1rem;
          }
          .hero-meta {
            margin-top: 0.4rem;
            color: #6d7179;
            font-size: 0.82rem;
            font-weight: 700;
            letter-spacing: 0.18em;
            text-transform: uppercase;
            text-align: center;
            text-wrap: balance;
          }
          .hero-button {
            position: relative;
            overflow: hidden;
            min-width: 12.75rem;
            border-radius: 999px;
            transition: transform 0.22s ease, box-shadow 0.22s ease, background 0.22s ease, color 0.22s ease, border-color 0.22s ease;
          }
          .hero-button::before {
            content: '';
            position: absolute;
            inset: 0;
            background: linear-gradient(120deg, rgba(255, 255, 255, 0) 18%, rgba(255, 255, 255, 0.34) 50%, rgba(255, 255, 255, 0) 82%);
            transform: translateX(-145%);
            animation: heroButtonSweep 5.1s ease-in-out infinite;
            pointer-events: none;
          }
          .hero-button:hover,
          .hero-button:focus-visible {
            transform: translateY(-4px) scale(1.01);
          }
          .hero-button-primary {
            background: #f59300;
            border-color: #f59300;
            color: #111111;
            box-shadow: 0 18px 34px rgba(245, 147, 0, 0.24);
            animation: heroPrimaryPulse 3.4s ease-in-out 1s infinite;
          }
          .hero-button-primary:hover,
          .hero-button-primary:focus-visible {
            color: #111111;
            box-shadow: 0 24px 40px rgba(245, 147, 0, 0.3);
          }
          .hero-button-secondary {
            border-color: rgba(17, 17, 17, 0.16);
            background: rgba(255, 255, 255, 0.82);
            color: #111111;
            box-shadow: 0 14px 28px rgba(17, 17, 17, 0.08);
            backdrop-filter: blur(10px);
            animation: heroSecondaryShake 4.8s ease-in-out 1.7s infinite;
          }
          .hero-button-secondary:hover,
          .hero-button-secondary:focus-visible {
            background: #111111;
            border-color: #111111;
            color: #ffffff;
            box-shadow: 0 18px 32px rgba(17, 17, 17, 0.16);
          }
          .hero-video-shell {
            width: 100%;
            // max-width: 48rem;
            margin: 0.8rem auto 0;
            animation: heroFadeUp 1.05s ease 0.12s both;
          }
          .hero-video-frame {
            position: relative;
            overflow: hidden;
            aspect-ratio: 16 / 9;
            border-radius: 1.4rem;
            background: #0f0f10;
            box-shadow: 0 30px 64px rgba(20, 14, 17, 0.16);
          }
          .hero-video {
            width: 100%;
            height: 100%;
            display: block;
            object-fit: cover;
          }
          @keyframes heroFadeUp {
            from {
              opacity: 0;
              transform: translateY(32px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          @keyframes heroGlowDrift {
            from {
              transform: translate3d(0, 0, 0) scale(1);
            }
            to {
              transform: translate3d(1rem, 1.3rem, 0) scale(1.08);
            }
          }
          @keyframes heroButtonSweep {
            0%, 64%, 100% {
              transform: translateX(-145%);
            }
            76% {
              transform: translateX(145%);
            }
          }
          @keyframes heroPrimaryPulse {
            0%, 100% {
              transform: translateY(0) scale(1);
              box-shadow: 0 18px 34px rgba(245, 147, 0, 0.24);
            }
            50% {
              transform: translateY(-2px) scale(1.025);
              box-shadow: 0 24px 42px rgba(245, 147, 0, 0.32);
            }
          }
          @keyframes heroSecondaryShake {
            0%, 100% {
              transform: translateX(0);
            }
            4% {
              transform: translateX(-2px);
            }
            8% {
              transform: translateX(2px);
            }
            12% {
              transform: translateX(-1px);
            }
            16% {
              transform: translateX(1px);
            }
            20% {
              transform: translateX(0);
            }
          }
          .about-support-card {
            background: linear-gradient(180deg, #111111 0%, #1f1a1d 100%);
          }
          .about-mini-stat {
            border: 1px solid rgba(255, 255, 255, 0.08);
            background: rgba(255, 255, 255, 0.04);
          }
          .about-mini-stat-value {
            color: #ffffff;
            font-size: clamp(1.6rem, 3vw, 2.4rem);
            font-weight: 700;
            line-height: 1;
          }
          .about-mini-stat-copy {
            color: rgba(255, 255, 255, 0.72);
          }
          .about-workflow-card {
            border-left: 4px solid #f59300;
          }
          .service-preview-card {
            position: relative;
            min-height: 116px;
            border-radius: 0;
            transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
          }
          .service-preview-card:hover {
            transform: translateY(-2px);
          }
          .service-preview-card.is-active {
            box-shadow: 0 18px 38px rgba(17, 17, 17, 0.14);
          }
          .service-preview-thumb {
            position: absolute;
            top: 0.85rem;
            right: 0.85rem;
            width: 3.6rem;
            aspect-ratio: 1 / 1;
            overflow: hidden;
            border-radius: 0.9rem;
            border: 1px solid rgba(255, 255, 255, 0.28);
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.12);
          }
          .service-preview-copy.has-thumb {
            padding-right: 4.75rem;
          }
          .service-preview-status {
            letter-spacing: 0.12em;
          }
          .service-compare-shell {
            position: relative;
          }
          .service-compare-stage {
            border-radius: 20px;
            cursor: ew-resize;
            touch-action: pan-y;
            user-select: none;
            background: #ddd0d8;
            box-shadow: 0 20px 44px rgba(38, 24, 34, 0.16);
            outline: none;
          }
          .service-compare-stage:focus-visible {
            box-shadow: 0 20px 44px rgba(38, 24, 34, 0.16), 0 0 0 4px rgba(249, 92, 25, 0.22);
          }
          .service-compare-line {
            position: absolute;
            top: 0;
            height: 100%;
            width: 2px;
            background: rgba(255, 255, 255, 0.98);
            box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.18);
          }
          .service-compare-handle {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0.25rem;
            width: 50px;
            height: 50px;
            border-radius: 999px;
            background: rgba(255, 255, 255, 0.96);
            border: 3px solid #ffffff;
            box-shadow: 0 10px 30px rgba(55, 30, 44, 0.2);
          }
          .service-compare-arrow {
            font-size: 1rem;
            line-height: 1;
            color: #ffffff;
            font-weight: 700;
            width: 14px;
            height: 14px;
            border-radius: 999px;
            background: rgba(255, 105, 147, 0.7);
            display: inline-flex;
            align-items: center;
            justify-content: center;
          }
          .service-compare-center-line {
            width: 2px;
            height: 20px;
            border-radius: 999px;
            background: rgba(255, 105, 147, 0.76);
          }
          .service-compare-label {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            min-height: 44px;
            padding: 0.75rem 1.55rem;
            border-radius: 0;
            background: rgba(255, 255, 255, 0.94);
            color: #54464e;
            font-size: 0.9rem;
            font-weight: 500;
            letter-spacing: 0.02em;
            white-space: nowrap;
            box-shadow: 0 14px 30px rgba(50, 24, 39, 0.14);
          }
          .service-compare-label-right {
            background: rgba(255, 255, 255, 0.82);
          }
          .service-compare-caption {
            position: absolute;
            left: 50%;
            bottom: -40px;
            transform: translateX(-50%);
            display: inline-flex;
            align-items: center;
            gap: 0.55rem;
            padding: 0.65rem 1rem;
            border-radius: 999px;
            background: #ffffff;
            box-shadow: 0 14px 30px rgba(52, 29, 43, 0.12);
            color: #5f4f59;
            font-size: 0.72rem;
            font-weight: 700;
            letter-spacing: 0.12em;
            text-transform: uppercase;
          }
          .service-compare-caption-service {
            color: #20161c;
          }
          .service-compare-caption-dot {
            width: 6px;
            height: 6px;
            border-radius: 999px;
            background: #ff7ea8;
          }
          .free-trial-pillar-card {
            height: 100%;
            padding: 1rem;
            border: 1px solid rgba(255, 255, 255, 0.12);
            background: rgba(255, 255, 255, 0.05);
          }
          .free-trial-pillar-label {
            margin-bottom: 0.55rem;
            color: #f8b24f;
            font-size: 0.72rem;
            font-weight: 800;
            letter-spacing: 0.16em;
            text-transform: uppercase;
          }
          .free-trial-pillar-copy {
            margin-bottom: 0;
            color: rgba(255, 255, 255, 0.76);
            line-height: 1.7;
          }
          .free-trial-step-card {
            height: 100%;
            padding: 1.1rem;
            border: 1px solid rgba(255, 255, 255, 0.12);
            background: rgba(255, 255, 255, 0.04);
          }
          .free-trial-step-number {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            min-width: 3.25rem;
            margin-bottom: 0.8rem;
            padding: 0.45rem 0.7rem;
            background: rgba(245, 147, 0, 0.14);
            color: #f8b24f;
            font-size: 0.7rem;
            font-weight: 800;
            letter-spacing: 0.16em;
            text-transform: uppercase;
          }
          .free-trial-step-title {
            margin-bottom: 0.55rem;
            color: #ffffff;
            font-size: 1.08rem;
          }
          .free-trial-step-copy {
            margin-bottom: 0;
            color: rgba(255, 255, 255, 0.76);
            line-height: 1.7;
          }
          .free-trial-note {
            border: 1px solid rgba(245, 147, 0, 0.22);
            background: linear-gradient(135deg, rgba(245, 147, 0, 0.14), rgba(255, 255, 255, 0.04));
          }
          .why-stay-intro {
            max-width: 32rem;
            margin-bottom: 1.25rem;
            color: #5d5d5d;
            line-height: 1.75;
          }
          .why-stay-card {
            height: 100%;
            padding: 1rem;
            border: 1px solid #e7e7e7;
            background: #f8f8f8;
            transition: transform 0.2s ease, box-shadow 0.2s ease;
          }
          .why-stay-card:hover {
            transform: translateY(-2px);
            box-shadow: 0 16px 32px rgba(17, 17, 17, 0.08);
          }
          .why-stay-card-kicker {
            color: #8a8a8a;
            font-size: 0.66rem;
            font-weight: 800;
            letter-spacing: 0.16em;
            text-transform: uppercase;
          }
          .why-stay-card-stat {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 0.38rem 0.7rem;
            background: #111111;
            color: #f8b24f;
            font-size: 0.66rem;
            font-weight: 800;
            letter-spacing: 0.14em;
            text-transform: uppercase;
          }
          .why-stay-card-title {
            margin-bottom: 0.45rem;
            color: #111111;
            font-size: 1.04rem;
          }
          .why-stay-card-copy {
            margin-bottom: 0;
            color: #5d5d5d;
            line-height: 1.65;
          }
          .why-stay-audience {
            display: flex;
            flex-wrap: wrap;
            gap: 0.6rem;
            margin-top: 1rem;
          }
          .why-stay-audience-chip {
            display: inline-flex;
            align-items: center;
            padding: 0.55rem 0.85rem;
            border: 1px solid rgba(255, 255, 255, 0.14);
            background: rgba(255, 255, 255, 0.06);
            color: #ffffff;
            font-size: 0.74rem;
            font-weight: 600;
          }
          @media (min-width: 992px) {
            .hero-company,
            .hero-headline {
              white-space: nowrap;
            }
          }
          @media (max-width: 767.98px) {
            .hero-section {
              padding-top: 0.5rem;
              padding-bottom: 2.5rem;
            }
            .hero-copy-block {
              gap: 0.55rem;
              padding-top: 0.35rem;
            }
            .hero-company {
              font-size: clamp(2.35rem, 11.5vw, 3.7rem);
              line-height: 0.94;
              white-space: normal;
            }
            .hero-headline {
              max-width: 100%;
              font-size: clamp(1.08rem, 4.9vw, 1.45rem);
              line-height: 1.24;
              white-space: normal;
            }
            .hero-description {
              font-size: 0.95rem;
              line-height: 1.62;
            }
            .hero-actions {
              width: 100%;
              flex-direction: column;
              gap: 0.8rem;
            }
            .hero-meta {
              font-size: 0.7rem;
              letter-spacing: 0.14em;
              line-height: 1.7;
            }
            .hero-button {
              width: 100%;
            }
            .hero-video-shell {
              max-width: 100%;
              margin-top: 1rem;
            }
            .hero-video-frame {
              border-radius: 1.1rem;
            }
            .service-compare-stage {
              border-radius: 16px;
            }
            .service-compare-handle {
              width: 46px;
              height: 46px;
            }
            .service-compare-label {
              min-height: 38px;
              padding: 0.6rem 1.1rem;
              font-size: 0.82rem;
            }
            .service-compare-caption {
              bottom: -34px;
              padding: 0.55rem 0.8rem;
              font-size: 0.64rem;
            }
            .free-trial-pillar-card,
            .free-trial-step-card,
            .why-stay-card {
              padding: 0.95rem;
            }
            .free-trial-step-title,
            .why-stay-card-title {
              font-size: 1rem;
            }
          }
          @media (prefers-reduced-motion: reduce) {
            .hero-section::before,
            .hero-section::after,
            .hero-copy-block,
            .hero-video-shell,
            .hero-button,
            .hero-button::before {
              animation: none !important;
            }
            .hero-button,
            .hero-button:hover,
            .hero-button:focus-visible {
              transition: none;
              transform: none;
            }
          }
        `}</style>
        <SitePageLayout activePath="/">
          <section className="hero-section">
            <div className="container px-md-5">
              <div className="hero-copy-shell">
                <div className="hero-copy-block">
                  <h1 className="hero-company">Hub PhoenixMedia Editors</h1>
                  <p className="hero-headline">
                    Professional Photo &amp; Video Editing Services for Photographers Worldwide
                  </p>
                  <p className="hero-description">
                    Giving you time to focus on what matters most &mdash; while we handle your editing with precision, consistency, and care.
                  </p>
                  <div className="hero-actions">
                    <Link className="btn hero-button hero-button-primary px-4 px-md-5 py-3 fw-bold text-uppercase" to="/contact">Start Free Trial</Link>
                    <Link className="btn hero-button hero-button-secondary px-4 px-md-5 py-3 fw-bold text-uppercase" to="/portfolio">View Services</Link>
                  </div>
                  <p className="hero-meta">Established 2017 | Team of 35 editors and retouchers | Trusted worldwide</p>
                </div>
                
              </div>
              <div className="hero-video-shell">
                  <div className="hero-video-frame">
                    <video className="hero-video" src="/assets/img/home/roadtrip_1.mp4" autoPlay loop muted playsInline preload="auto" aria-label="Hub PhoenixMedia editing showcase video" />
                  </div>
                </div>
            </div>
          </section>
          <section className="pt-4 pt-md-6 pb-5 pb-md-6 overflow-hidden" id="about">
            <div className="container px-md-5">
              <div className="row g-4 g-lg-5 align-items-stretch">
                <div className="col-lg-5">
                  <div className="about-support-card text-white p-4 p-md-5 shadow-sm h-100 d-flex flex-column">
                    <div className="mb-4">
                      <p className="text-warning text-uppercase fw-bold mb-2">Trusted Since</p>
                      <h2 className="display-4 mb-3 lh-1 text-white">2017</h2>
                      <p className="text-300 mb-0">Consistent editing support for photographers, studios, and creative teams that need reliable post-production without losing their style.</p>
                    </div>
                    <div className="row g-3">
                      <div className="col-sm-6">
                        <div className="about-mini-stat p-3 p-md-4 h-100">
                          <p className="text-warning text-uppercase fw-bold fs--2 mb-2">Team Strength</p>
                          <p className="about-mini-stat-value mb-2">35</p>
                          <p className="about-mini-stat-copy mb-0">Editors and retouchers focused on consistent delivery.</p>
                        </div>
                      </div>
                      <div className="col-sm-6">
                        <div className="about-mini-stat p-3 p-md-4 h-100">
                          <p className="text-warning text-uppercase fw-bold fs--2 mb-2">Global Support</p>
                          <p className="about-mini-stat-value mb-2">24/7</p>
                          <p className="about-mini-stat-copy mb-0">Fast communication for clients across different time zones.</p>
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="bg-white text-dark p-3 p-md-4 shadow-sm about-workflow-card">
                          <p className="text-warning text-uppercase fw-bold fs--2 mb-2">Workflow Fit</p>
                          <h3 className="mb-2">Built around your editing style and delivery process.</h3>
                          <p className="text-700 mb-0">From wedding batches to premium retouching, we shape the workflow around your look, deadlines, and client expectations.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-7">
                  <p className="text-warning text-uppercase fw-bold mb-2">About Us</p>
                  <h2 className="fs-3 fs-md-5 mb-4">Professional editing support built for photographers who need quality, speed, and consistency.</h2>
                  <p className="text-300 mb-3">Hub PhoenixMedia Editors is a professional photo and video editing company based in Mumbai, India, serving photographers and studios across the globe.</p>
                  <p className="text-300 mb-4">Established in 2017, our team has built a strong reputation for tailored editing, dependable turnaround, and results that stay true to each client&apos;s style.</p>
                  <div className="row g-3 mb-4">
                    <div className="col-sm-6">
                      <div className="bg-light h-100 p-3 p-md-4 border-start border-4 border-warning">
                        <p className="text-warning text-uppercase fw-bold fs--1 mb-2">Wedding Editors</p>
                        <h3 className="mb-1">20 Specialists</h3>
                        <p className="text-300 mb-0">Built for high-volume wedding projects with smooth, consistent delivery.</p>
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="bg-light h-100 p-3 p-md-4 border-start border-4 border-dark">
                        <p className="text-warning text-uppercase fw-bold fs--1 mb-2">Expert Retouchers</p>
                        <h3 className="mb-1">15 Specialists</h3>
                        <p className="text-300 mb-0">Focused on premium retouching work that still looks natural and refined.</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-black text-white p-4 p-md-5">
                    <p className="text-warning text-uppercase fw-bold mb-2">Our Mission</p>
                    <h3 className="text-white mb-3">Helping photographers save time, grow with confidence, and keep every project consistent.</h3>
                    <p className="text-300 mb-0">We understand the pressure of tight deadlines, large workloads, and client expectations, so we provide a complete post-production workflow tailored to your editing style.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="pt-4 pt-md-5 pb-4 pb-md-5" id="services">
            <div className="container px-md-5">
              <div className="row justify-content-center text-center mb-4 mb-md-5">
                <div className="col-lg-8">
                  <p className="text-warning text-uppercase fw-bold mb-2">Our Services</p>
                  <h2 className="fs-2 fs-md-5 mb-3">Interactive before and after previews for the editing work your clients care about most.</h2>
                  <p className="text-300 mb-0">Explore each editing category, switch previews instantly, and compare the final look with a live before and after slider.</p>
                </div>
              </div>
              <div className="d-flex flex-wrap justify-content-center gap-2 mb-4 mb-md-5">
                {homeServiceShowcases.map((service) => {
                  const isActive = service.id === activeServiceId
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => handleServiceChange(service.id)}
                      className={`btn rounded-0 px-3 py-2 text-uppercase fw-bold shadow-none fs--2 ${isActive ? 'btn-dark text-white' : 'btn-outline-dark'}`}
                    >
                      {service.label}
                    </button>
                  )
                })}
              </div>
              <div className="row g-4 g-lg-5 align-items-start">
                <div className="col-lg-7">
                  <ServiceComparisonSlider
                    before={activeSample.before}
                    after={activeSample.after}
                    compareValue={compareValue}
                    onChange={setCompareValue}
                    serviceLabel={activeService.label}
                    sampleName={activeSample.name}
                  />
                </div>
                <div className="col-lg-5">
                  <div className="bg-white border border-200 p-3 shadow-sm">
                    <p className="text-warning text-uppercase fw-bold mb-2">{activeService.eyebrow}</p>
                    <h3 className="fs-2 mb-2">{activeService.title}</h3>
                    <p className="text-300 mb-2">{activeService.description}</p>
                    <div className="mb-3">
                      <p className="text-uppercase fw-bold fs--2 text-dark mb-2">Services Include</p>
                      <div className="d-flex flex-wrap gap-1">
                        {activeService.includes.map((item) => (
                          <span key={item} className="bg-light border border-200 px-2 py-1 fs--2 text-dark">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="d-flex align-items-center justify-content-between mb-2">
                      <p className="text-uppercase fw-bold fs--2 text-dark mb-0">Choose a preview</p>
                      <p className="text-uppercase fw-bold fs--2 text-300 mb-0">{activeSampleIndex + 1} / {activeService.samples.length}</p>
                    </div>
                    <div className="row g-2">
                    {activeService.samples.map((sample, index) => {
                      const isActive = index === activeSampleIndex
                      const previewThumb = sample.detail
                      return (
                        <div className="col-12" key={`${activeService.id}-${sample.name}-${index}`}>
                          <button
                            type="button"
                            onClick={() => handleSampleChange(index)}
                            className="w-100 text-start border-0 p-0 bg-transparent"
                          >
                            <div className={`service-preview-card p-3 ${isActive ? 'bg-black text-white shadow-sm is-active' : 'bg-light text-dark border border-200'}`}>
                              {previewThumb ? (
                                <div className="service-preview-thumb">
                                  <img className="img-fluid w-100 h-100" style={{ objectFit: 'cover' }} src={previewThumb} alt={`${sample.name} preview`} />
                                </div>
                              ) : null}
                              <div className={`service-preview-copy ${previewThumb ? 'has-thumb' : ''}`}>
                                <div className="d-flex align-items-start justify-content-between gap-2 mb-1">
                                  <p className="text-uppercase fw-bold fs--2 mb-0 text-warning">Preview {index + 1}</p>
                                  {!isActive ? (
                                    <span className="service-preview-status text-uppercase fw-bold fs--2 flex-shrink-0 text-dark">Open</span>
                                  ) : null}
                                </div>
                                <h4 className={`fs-1 mb-1 ${isActive ? 'text-white' : 'text-dark'}`}>{sample.name}</h4>
                                <p className={`mb-0 fs--2 ${isActive ? 'text-200' : 'text-300'}`}>{isActive ? 'Loaded in the comparison slider now.' : 'Tap to compare this edit.'}</p>
                              </div>
                            </div>
                          </button>
                        </div>
                      )
                    })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="pt-3 pt-md-4 pb-5 pb-md-6" id="free-trial">
            <div className="container px-md-5">
              <div className="row g-4 g-lg-5 align-items-stretch">
                <div className="col-lg-7">
                  <div className="bg-black text-white p-4 p-md-5 h-100 shadow-sm">
                    <p className="text-warning text-uppercase fw-bold mb-2">Free Trial</p>
                    <h2 className="fs-2 fs-md-4 text-white mb-3">Risk-free start for photographers who want to check our editing quality before committing.</h2>
                    <p className="text-300 mb-4">We provide a free trial so you can experience our workflow, quality, and consistency before sending full batches.</p>
                    <div className="row g-3 mb-3">
                      {freeTrialPillars.map((pillar) => (
                        <div className="col-md-4" key={pillar.label}>
                          <div className="free-trial-pillar-card">
                            <p className="free-trial-pillar-label">{pillar.label}</p>
                            <p className="free-trial-pillar-copy">{pillar.copy}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="row g-3">
                      {freeTrialSteps.map((step, index) => (
                        <div className="col-md-6" key={step.title}>
                          <div className="free-trial-step-card">
                            <span className="free-trial-step-number">Step {index + 1}</span>
                            <h3 className="free-trial-step-title">{step.title}</h3>
                            <p className="free-trial-step-copy">{step.copy}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="free-trial-note p-3 p-md-4 mt-4">
                      <p className="text-warning text-uppercase fw-bold fs--2 mb-2">What Happens Next</p>
                      <p className="text-200 mb-0">Once you are satisfied with the sample results, we continue with the same approved direction so you can send full batches with more confidence and less back-and-forth.</p>
                    </div>
                  </div>
                </div>
                <div className="col-lg-5">
                  <div className="bg-white border border-200 h-100 shadow-sm overflow-hidden">
                    <div className="position-relative overflow-hidden" style={{ aspectRatio: '16 / 9' }}>
                      <img className="img-fluid w-100 h-100" style={{ objectFit: 'cover' }} src="/assets/img/Fashion & Beauty/Collage_Fotor67.jpg" alt="Editing turnaround showcase" />
                      <div className="position-absolute bottom-0 start-0 w-100 p-3 p-md-4" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.72) 100%)' }}>
                        <p className="text-warning text-uppercase fw-bold mb-1">Turnaround Time</p>
                        <p className="text-white mb-0">Fast, dependable delivery for both regular and urgent projects.</p>
                      </div>
                    </div>
                    <div className="p-4 p-md-4">
                      <div className="bg-light border border-200 p-3 p-md-4 mb-3">
                        <p className="text-uppercase fw-bold fs--2 text-dark mb-2">Standard Delivery</p>
                        <h3 className="mb-1">2 - 5 business days</h3>
                        <p className="text-300 mb-0">Reliable delivery for regular editing batches and scheduled projects.</p>
                      </div>
                      <div className="bg-black text-white p-3 p-md-4">
                        <p className="text-warning text-uppercase fw-bold fs--2 mb-2">Urgent Delivery</p>
                        <h3 className="mb-1 text-white">50% additional charges</h3>
                        <p className="text-300 mb-0">Available for priority work when you need faster turnaround.</p>
                      </div>
                      <div className="d-flex gap-3 mt-3">
                        <div className="bg-light border border-200 px-3 py-2 flex-fill">
                          <p className="text-uppercase fw-bold fs--2 text-warning mb-1">Workflow</p>
                          <p className="mb-0 fs--1 text-dark">Simple, clear, and client-ready delivery.</p>
                        </div>
                        <div className="bg-light border border-200 px-3 py-2 flex-fill">
                          <p className="text-uppercase fw-bold fs--2 text-warning mb-1">Priority</p>
                          <p className="mb-0 fs--1 text-dark">Rush support available when deadlines get tight.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="pt-1 pt-md-2 pb-7 pb-md-8" id="why-us">
            <div className="container px-md-5">
              <div className="row g-4 g-lg-5 align-items-stretch">
                <div className="col-lg-6">
                  <div className="bg-black text-white p-3 p-md-4 h-100 shadow-sm">
                    <div className="overflow-hidden mb-3" style={{ aspectRatio: '16 / 11' }}>
                      <img className="img-fluid w-100 h-100" style={{ objectFit: 'cover' }} src="/assets/img/Headshot/3.jpg" alt="Photo editing showcase" />
                    </div>
                    <div className="px-1 px-md-2 pb-1">
                      <p className="text-warning text-uppercase fw-bold mb-2">Why Choose Us</p>
                      <h2 className="fs-2 fs-md-4 text-white mb-3">A dependable editing partner for photographers who care about speed, consistency, and client-ready results.</h2>
                      <p className="text-300 mb-0">Built for long-term creative support with reliable communication, careful file handling, and editing that stays true to your style.</p>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="bg-white border border-200 p-4 p-md-5 h-100 shadow-sm">
                    <p className="text-warning text-uppercase fw-bold mb-2">Why Photographers Stay With Us</p>
                    <p className="why-stay-intro">Long-term partnerships usually come from consistent edits, practical communication, and a workflow that saves photographers time without making quality feel outsourced.</p>
                    <div className="row g-3">
                      {whyChoosePoints.map((point) => (
                        <div className="col-sm-6" key={point.title}>
                          <div className="why-stay-card">
                            <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
                              <span className="why-stay-card-kicker">Reason</span>
                              <span className="why-stay-card-stat">{point.stat}</span>
                            </div>
                            <h3 className="why-stay-card-title">{point.title}</h3>
                            <p className="why-stay-card-copy">{point.copy}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="bg-black text-white p-3 p-md-4 mt-3">
                      <p className="text-warning text-uppercase fw-bold fs--2 mb-2">Best For</p>
                      <p className="mb-0 text-300">Wedding photographers, portrait studios, beauty teams, ecommerce brands, real estate photographers, and creators who need dependable outsourced editing support.</p>
                      <div className="why-stay-audience">
                        {audienceChips.map((chip) => (
                          <span className="why-stay-audience-chip" key={chip}>{chip}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </SitePageLayout>
      </div>
    </Page>
  )
}
