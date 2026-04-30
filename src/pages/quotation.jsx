import { Link } from 'react-router-dom'
import Page from '../components/Page.jsx'
import SitePageLayout from '../components/SitePageLayout.jsx'

const quotationServices = [
  {
    title: 'Wedding Photo Editing Services',
    services: [
      'Culling',
      'Color Correction',
      'Exposure Adjustment',
      'Cropping & Straightening',
      'Skin Retouching',
      'Noise Reduction',
      'Lightroom Preset Application',
      'Album Editing',
    ],
    pricing: [
      {
        label: 'Culling',
        value: '$0.07 per image',
      },
      {
        label: 'Color Correction (Wedding Images - Lightroom)',
        value: '$0.15 and above per image',
      },
      {
        label: 'Color Correction (Lifestyle, Events, Portrait, Fashion, etc.)',
        value: '$0.50 and above per image',
      },
    ],
  },
  {
    title: 'Fashion & Beauty Retouching',
    services: [
      'High-End Skin Retouching',
      'Frequency Separation',
      'Dodge & Burn',
      'Hair Retouching',
      'Blemish Removal',
      'Color Grading',
      'Magazine-Level Retouching',
    ],
    pricing: [
      {
        label: 'Basic Retouching',
        value: '$8 per image',
      },
      {
        label: 'High-End Retouching',
        value: '$15 per image',
      },
      {
        label: 'Expert-Level High-End Retouching',
        value: '$30 and above per image',
      },
    ],
  },
  {
    title: 'Headshot & Portrait Retouching',
    services: [
      'Skin Retouching',
      'Teeth Whitening',
      'Eye Enhancement',
      'Stray Hair Removal',
      'Background Cleanup',
      'Object Removal',
    ],
    pricing: [
      {
        label: 'Basic Retouching',
        value: '$8 per image',
      },
      {
        label: 'High-End Retouching',
        value: '$15 per image',
      },
      {
        label: 'Expert-Level High-End Retouching',
        value: '$30 and above per image',
      },
    ],
  },
  {
    title: 'Product & Ecommerce Photo Editing',
    services: [
      'Clipping Path',
      'Background Removal',
      'Shadow Creation',
      'Reflection Effects',
      'Color Correction',
      'Product Retouching',
    ],
    pricing: [
      {
        label: 'Path Clipping / Product Retouching',
        value: '$1.20 and above per image',
      },
    ],
  },
  {
    title: 'Real Estate Photo Editing',
    services: [
      'HDR Blending',
      'Flambient Editing',
      'Sky Replacement',
      'Window Pull',
      'Exposure Correction',
      'Object Removal',
    ],
    pricing: [
      {
        label: 'Real Estate Retouching',
        value: '$2 and above per image',
      },
    ],
  },
  {
    title: 'Video Editing Services',
    services: [
      'Audio Leveling',
      'Color Correction',
      'Stabilization',
      'Music Addition',
      'Transitions',
      'Highlight Videos',
    ],
    pricing: [
      {
        label: 'Video Editing',
        value: '$30 and above per minute',
        note: 'Depends on video type, editing complexity, and instructions.',
      },
    ],
  },
]

const freeTrialSteps = [
  'Send a few RAW wedding images',
  'Share your editing style or reference image',
  'Receive edited samples',
  'Approve and start full project',
]

const requestChecklist = [
  {
    label: 'Project Type',
    copy: 'Tell us which service you need and whether it is a one-time batch or ongoing work.',
  },
  {
    label: 'Volume',
    copy: 'Share image count or video duration so we can respond with the right estimate structure.',
  },
  {
    label: 'Reference Style',
    copy: 'Attach sample edits, Lightroom references, or mood images when you want us to match a specific look.',
  },
  {
    label: 'Turnaround',
    copy: 'Let us know your expected delivery window, especially for urgent jobs or recurring deadlines.',
  },
]

const supportOptions = [
  {
    label: 'Email',
    value: 'info@photoeditorsservice.com',
    href: 'mailto:info@photoeditorsservice.com?subject=Quotation%20Request',
  },
  {
    label: 'Direct Line',
    value: '+91 9987145759',
    href: 'tel:+919987145759',
  },
  {
    label: 'WhatsApp',
    value: 'Chat with the team',
    href: 'https://wa.me/919987145759',
  },
]

export default function QuotationPage() {
  return (
    <Page title="Quotation | Hub PhoenixMedia Editors">
      <SitePageLayout
        activePath="/quotation"
        headerContent={(
          <div className="site-page-banner">
            <p className="site-page-banner-kicker">Quotation</p>
            <h1 className="site-page-banner-title">Quotation & Pricing</h1>
          </div>
        )}
      >
        <style>{`
          .quotation-hero-section {
            position: relative;
            overflow: hidden;
            padding: 1rem 0 4rem;
          }
          .quotation-hero-section::before {
            content: '';
            position: absolute;
            top: -7rem;
            right: -6rem;
            width: 24rem;
            height: 24rem;
            border-radius: 999px;
            background: radial-gradient(circle, rgba(245, 147, 0, 0.14) 0%, rgba(245, 147, 0, 0) 72%);
            pointer-events: none;
          }
          .quotation-hero-copy {
            max-width: 43rem;
          }
          .quotation-hero-lead {
            color: #616161;
            line-height: 1.9;
          }
          .quotation-action-row {
            display: flex;
            flex-wrap: wrap;
            gap: 0.85rem;
          }
          .quotation-hero-panel {
            height: 100%;
            padding: 1.4rem;
            background: linear-gradient(180deg, #111111 0%, #1f1a1d 100%);
            color: #ffffff;
            box-shadow: 0 28px 56px rgba(17, 17, 17, 0.12);
          }
          .quotation-hero-panel-kicker {
            color: #f8b24f;
            font-size: 0.78rem;
            font-weight: 800;
            letter-spacing: 0.16em;
            text-transform: uppercase;
          }
          .quotation-hero-panel h2 {
            color: #ffffff;
            font-size: clamp(1.65rem, 2.2vw, 2.15rem);
            line-height: 1.2;
          }
          .quotation-hero-panel p {
            color: rgba(255, 255, 255, 0.76);
            line-height: 1.8;
          }
          .quotation-hero-note {
            padding: 1rem;
            border: 1px solid rgba(245, 147, 0, 0.2);
            background: rgba(245, 147, 0, 0.1);
          }
          .quotation-services-section {
            padding-bottom: 4rem;
          }
          .quotation-section-copy {
            color: #666666;
            line-height: 1.85;
            max-width: 46rem;
          }
          .quotation-service-card {
            height: 100%;
            padding: 1.35rem;
            background: #ffffff;
            border: 1px solid #ececec;
            box-shadow: 0 18px 36px rgba(17, 17, 17, 0.06);
          }
          .quotation-service-top {
            display: flex;
            align-items: flex-start;
            gap: 1rem;
            margin-bottom: 1.2rem;
          }
          .quotation-service-number {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            min-width: 3rem;
            padding: 0.45rem 0.7rem;
            background: #111111;
            color: #f8b24f;
            font-size: 0.72rem;
            font-weight: 800;
            letter-spacing: 0.14em;
            text-transform: uppercase;
          }
          .quotation-service-title {
            color: #111111;
            font-size: 1.28rem;
            line-height: 1.35;
          }
          .quotation-service-block + .quotation-service-block {
            margin-top: 1.3rem;
          }
          .quotation-service-kicker {
            color: #f59300;
            font-size: 0.72rem;
            font-weight: 800;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            margin-bottom: 0.8rem;
          }
          .quotation-service-list {
            display: flex;
            flex-wrap: wrap;
            gap: 0.55rem;
            margin: 0;
            padding: 0;
            list-style: none;
          }
          .quotation-service-list li {
            padding: 0.5rem 0.75rem;
            background: #fff7eb;
            border: 1px solid #f4e1c8;
            color: #4a4a4a;
            font-size: 0.78rem;
            font-weight: 600;
            line-height: 1.45;
          }
          .quotation-price-list {
            display: grid;
            gap: 0.75rem;
          }
          .quotation-price-item {
            padding: 0.95rem 1rem;
            border: 1px solid #ececec;
            background: #fafafa;
          }
          .quotation-price-label {
            margin-bottom: 0.35rem;
            color: #666666;
            font-size: 0.84rem;
            font-weight: 700;
            line-height: 1.6;
          }
          .quotation-price-value {
            margin-bottom: 0;
            color: #111111;
            font-size: 1rem;
            font-weight: 800;
            line-height: 1.4;
          }
          .quotation-price-note {
            margin: 0.45rem 0 0;
            color: #6a6a6a;
            font-size: 0.84rem;
            line-height: 1.7;
          }
          .quotation-free-trial-section {
            padding: 4rem 0;
            background: #111111;
            color: #ffffff;
          }
          .quotation-free-trial-panel {
            height: 100%;
            padding: 1.4rem;
            border: 1px solid rgba(255, 255, 255, 0.1);
            background: rgba(255, 255, 255, 0.04);
          }
          .quotation-free-trial-copy {
            color: rgba(255, 255, 255, 0.76);
            line-height: 1.85;
          }
          .quotation-free-trial-note {
            margin-top: 1rem;
            padding: 1rem;
            background: rgba(245, 147, 0, 0.14);
            border: 1px solid rgba(245, 147, 0, 0.2);
            color: rgba(255, 255, 255, 0.84);
            line-height: 1.8;
          }
          .quotation-trial-step-card {
            height: 100%;
            padding: 1.15rem;
            border: 1px solid rgba(255, 255, 255, 0.1);
            background: rgba(255, 255, 255, 0.05);
          }
          .quotation-trial-step-number {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            min-width: 3.2rem;
            padding: 0.45rem 0.7rem;
            margin-bottom: 0.8rem;
            background: rgba(245, 147, 0, 0.14);
            color: #f8b24f;
            font-size: 0.72rem;
            font-weight: 800;
            letter-spacing: 0.14em;
            text-transform: uppercase;
          }
          .quotation-trial-step-card p {
            margin-bottom: 0;
            color: rgba(255, 255, 255, 0.78);
            line-height: 1.8;
          }
          .quotation-contact-section {
            padding: 4rem 0 5rem;
          }
          .quotation-request-card {
            height: 100%;
            padding: 1.4rem;
            background: #ffffff;
            border: 1px solid #ececec;
            box-shadow: 0 18px 36px rgba(17, 17, 17, 0.06);
          }
          .quotation-detail-card {
            height: 100%;
            padding: 1rem;
            background: #fffaf5;
            border: 1px solid #f0e3d3;
          }
          .quotation-detail-label {
            color: #8a8a8a;
            font-size: 0.72rem;
            font-weight: 800;
            letter-spacing: 0.14em;
            text-transform: uppercase;
          }
          .quotation-detail-card p {
            color: #4f4f4f;
            line-height: 1.75;
            margin-bottom: 0;
          }
          .quotation-message-card {
            margin-top: 1.1rem;
            padding: 1.1rem;
            background: #111111;
            color: #ffffff;
          }
          .quotation-message-card p {
            color: rgba(255, 255, 255, 0.76);
            line-height: 1.85;
            margin-bottom: 0;
          }
          .quotation-support-panel {
            height: 100%;
            padding: 1.4rem;
            background: linear-gradient(180deg, #111111 0%, #1f1a1d 100%);
            color: #ffffff;
            box-shadow: 0 28px 56px rgba(17, 17, 17, 0.12);
          }
          .quotation-support-list {
            display: flex;
            flex-direction: column;
            gap: 0.9rem;
          }
          .quotation-support-item {
            display: block;
            padding: 1rem;
            border: 1px solid rgba(255, 255, 255, 0.12);
            background: rgba(255, 255, 255, 0.05);
            color: #ffffff;
            text-decoration: none;
            transition: background 0.2s ease, transform 0.2s ease;
          }
          .quotation-support-item:hover,
          .quotation-support-item:focus-visible {
            background: rgba(255, 255, 255, 0.09);
            color: #ffffff;
            transform: translateY(-2px);
          }
          .quotation-support-label {
            display: block;
            color: #f8b24f;
            font-size: 0.72rem;
            font-weight: 800;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            margin-bottom: 0.45rem;
          }
          .quotation-support-value {
            display: block;
            color: rgba(255, 255, 255, 0.82);
            line-height: 1.7;
          }
          .quotation-support-copy {
            color: rgba(255, 255, 255, 0.74);
            line-height: 1.85;
          }
          .quotation-support-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 0.8rem;
            margin-top: 1.25rem;
          }
          @media (max-width: 991.98px) {
            .quotation-hero-section,
            .quotation-services-section,
            .quotation-contact-section {
              padding-bottom: 3.5rem;
            }
            .quotation-free-trial-section {
              padding: 3.5rem 0;
            }
          }
          @media (max-width: 767.98px) {
            .quotation-hero-panel,
            .quotation-service-card,
            .quotation-free-trial-panel,
            .quotation-trial-step-card,
            .quotation-request-card,
            .quotation-detail-card,
            .quotation-support-panel {
              padding: 1rem;
            }
            .quotation-service-top {
              flex-direction: column;
            }
          }
        `}</style>

        <section className="quotation-hero-section">
          <div className="container px-md-5">
            <div className="row g-4 g-lg-5 align-items-stretch">
              <div className="col-lg-7">
                <div className="quotation-hero-copy">
                  <p className="text-warning text-uppercase fw-bold mb-2">Quotation & Pricing</p>
                  <h2 className="fs-2 fs-md-5 mb-3">Service details and pricing updated with the latest categories, rates, and free trial workflow.</h2>
                  <p className="quotation-hero-lead mb-3">Below you can review the exact service coverage and pricing structure for wedding editing, fashion and beauty retouching, headshots, ecommerce, real estate, and video editing.</p>
                  <p className="quotation-hero-lead mb-4">Once you are ready, send your brief, references, and delivery notes so we can respond with the best next step for your project.</p>

                  <div className="quotation-action-row">
                    <a className="btn btn-dark rounded-0 px-4 py-3 fw-bold text-uppercase" href="mailto:info@photoeditorsservice.com?subject=Quotation%20Request">Email Your Brief</a>
                    <a className="btn btn-outline-dark rounded-0 px-4 py-3 fw-bold text-uppercase" href="https://wa.me/919987145759" target="_blank" rel="noreferrer">Chat On WhatsApp</a>
                  </div>
                </div>
              </div>

              <div className="col-lg-5">
                <div className="quotation-hero-panel">
                  <p className="quotation-hero-panel-kicker mb-2">Current quotation guide</p>
                  <h2 className="mb-3">Clear service lists, visible starting prices, and a free trial option before full batches begin.</h2>
                  <p className="mb-3">This page now focuses first on the exact service and pricing content, then adds a simple contact section to help clients send cleaner requests.</p>
                  <div className="quotation-hero-note">
                    <p className="mb-0">Final pricing can still increase for more advanced retouching depth, difficult extractions, urgent delivery, or special instructions.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="quotation-services-section">
          <div className="container px-md-5">
            <div className="row g-4 mb-4 mb-md-5">
              <div className="col-lg-8">
                <p className="text-warning text-uppercase fw-bold mb-2">Services & Pricing</p>
                <h2 className="fs-2 fs-md-5 mb-3">Updated quotation content for every editing category.</h2>
                <p className="quotation-section-copy mb-0">The service lists and pricing blocks below follow your new quotation content, replacing the older category and process sections.</p>
              </div>
            </div>
            <div className="row g-4">
              {quotationServices.map((service, index) => (
                <div className="col-lg-6" key={service.title}>
                  <article className="quotation-service-card">
                    <div className="quotation-service-top">
                      <span className="quotation-service-number">{String(index + 1).padStart(2, '0')}</span>
                      <h3 className="quotation-service-title mb-0">{service.title}</h3>
                    </div>

                    <div className="quotation-service-block">
                      <p className="quotation-service-kicker">Services Include</p>
                      <ul className="quotation-service-list">
                        {service.services.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="quotation-service-block">
                      <p className="quotation-service-kicker">Pricing</p>
                      <div className="quotation-price-list">
                        {service.pricing.map((item) => (
                          <div className="quotation-price-item" key={item.label}>
                            <p className="quotation-price-label">{item.label}</p>
                            <p className="quotation-price-value">{item.value}</p>
                            {item.note ? <p className="quotation-price-note">{item.note}</p> : null}
                          </div>
                        ))}
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="quotation-free-trial-section">
          <div className="container px-md-5">
            <div className="row g-4 g-lg-5 align-items-stretch">
              <div className="col-lg-5">
                <div className="quotation-free-trial-panel">
                  <p className="text-warning text-uppercase fw-bold mb-2">Free Trial</p>
                  <h2 className="fs-2 fs-md-4 text-white mb-3">FREE TRIAL - Risk-Free Start</h2>
                  <p className="quotation-free-trial-copy mb-3">We provide a free trial for photographers who want to experience our editing quality before committing.</p>
                  <p className="text-warning text-uppercase fw-bold mb-2">How It Works</p>
                  <div className="quotation-free-trial-note">
                    Once you are satisfied with the results, you can continue sending full batches.
                  </div>
                </div>
              </div>

              <div className="col-lg-7">
                <div className="row g-4">
                  {freeTrialSteps.map((step, index) => (
                    <div className="col-md-6" key={step}>
                      <div className="quotation-trial-step-card">
                        <span className="quotation-trial-step-number">Step {index + 1}</span>
                        <p>{step}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="quotation-contact-section">
          <div className="container px-md-5">
            <div className="row g-4 g-lg-5 align-items-stretch">
              <div className="col-lg-7">
                <div className="quotation-request-card">
                  <p className="text-warning text-uppercase fw-bold mb-2">Request Details</p>
                  <h2 className="fs-2 fs-md-4 mb-3">Send a short brief with the basics and we can guide the next step quickly.</h2>
                  <p className="quotation-section-copy mb-4">This section is added after the pricing content to make it easier for visitors to send a complete quotation request without confusion.</p>

                  <div className="row g-3">
                    {requestChecklist.map((item) => (
                      <div className="col-md-6" key={item.label}>
                        <div className="quotation-detail-card">
                          <p className="quotation-detail-label mb-2">{item.label}</p>
                          <p>{item.copy}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="quotation-message-card">
                    <p className="text-warning text-uppercase fw-bold mb-2">Simple Message Template</p>
                    <p>Hello, I need a quotation for [service type]. My expected volume is [image count or video duration]. The editing style should match [reference]. My target turnaround is [timeframe]. Please advise the best next step.</p>
                  </div>
                </div>
              </div>

              <div className="col-lg-5">
                <div className="quotation-support-panel">
                  <p className="text-warning text-uppercase fw-bold mb-2">Direct Contact</p>
                  <h2 className="fs-3 text-white mb-3">Choose the easiest way to send your quotation request.</h2>
                  <p className="quotation-support-copy mb-4">If you already have sample files ready, email is usually the cleanest place to start. For quick questions, WhatsApp works well too.</p>

                  <div className="quotation-support-list">
                    {supportOptions.map((item) => (
                      <a
                        className="quotation-support-item"
                        href={item.href}
                        key={item.label}
                        target={item.href.startsWith('https://') ? '_blank' : undefined}
                        rel={item.href.startsWith('https://') ? 'noreferrer' : undefined}
                      >
                        <span className="quotation-support-label">{item.label}</span>
                        <span className="quotation-support-value">{item.value}</span>
                      </a>
                    ))}
                  </div>

                  <div className="quotation-support-actions">
                    <Link className="btn btn-warning rounded-0 px-4 py-3 fw-bold text-uppercase" to="/portfolio">See Portfolio</Link>
                    <Link className="btn btn-outline-light rounded-0 px-4 py-3 fw-bold text-uppercase" to="/contact">Start Free Trial</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </SitePageLayout>
    </Page>
  )
}
