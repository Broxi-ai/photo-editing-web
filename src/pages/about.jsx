import { Link } from 'react-router-dom'
import Page from '../components/Page.jsx'
import SitePageLayout from '../components/SitePageLayout.jsx'

const companyMetrics = [
  {
    label: 'Established',
    value: '2017',
    copy: 'Built to support photographers with dependable editing and long-term consistency.',
  },
  {
    label: 'Team Size',
    value: '35',
    copy: 'Editors and retouchers working across multiple image categories and delivery needs.',
  },
  {
    label: 'Wedding Desk',
    value: '20',
    copy: 'Specialists focused on large wedding volumes, gallery consistency, and faster batch flow.',
  },
  {
    label: 'Retouching Desk',
    value: '15',
    copy: 'Advanced retouchers handling premium portraits, beauty cleanup, and polished finishing.',
  },
]

const valueCards = [
  {
    title: 'Style First',
    copy: 'We shape the edit around your reference, color preference, and delivery expectations so the work feels like your own brand.',
  },
  {
    title: 'Clear Communication',
    copy: 'Fast replies, straightforward updates, and simpler review loops help projects move without confusion or missed details.',
  },
  {
    title: 'Reliable Turnaround',
    copy: 'Our workflow is designed to keep regular batches, urgent requests, and ongoing client deadlines on track.',
  },
  {
    title: 'Long-Term Support',
    copy: 'We are built for ongoing relationships, not just one-off edits, so the process becomes easier over time.',
  },
]

const timelineMoments = [
  {
    year: '2017',
    title: 'Started in Mumbai',
    copy: 'Hub PhoenixMedia Editors began with a focus on dependable support for photographers who needed consistent post-production help.',
  },
  {
    year: '2019',
    title: 'Scaled wedding production',
    copy: 'The team expanded wedding editing capacity to handle larger galleries while keeping style consistency under tighter timelines.',
  },
  {
    year: '2022',
    title: 'Broadened specialty work',
    copy: 'Retouching, product cleanup, portrait polish, and real estate enhancement became stronger parts of the delivery pipeline.',
  },
  {
    year: 'Today',
    title: 'Serving global clients',
    copy: 'We continue supporting photographers, studios, and creative teams across different regions and working hours.',
  },
]

const workflowSteps = [
  {
    step: '01',
    title: 'Share Your Files',
    copy: 'Send RAW files, selects, or working folders through the process that fits your current workflow.',
  },
  {
    step: '02',
    title: 'Set The Direction',
    copy: 'Reference images, sample edits, presets, and written notes help us align with your expected look from the start.',
  },
  {
    step: '03',
    title: 'Edit And Review',
    copy: 'Our team works through editing and internal quality checks before the files come back for your review.',
  },
  {
    step: '04',
    title: 'Deliver With Consistency',
    copy: 'Final delivery stays organized, polished, and easier to scale when you need regular or high-volume support.',
  },
]

const partnerTypes = [
  'Wedding photographers',
  'Portrait studios',
  'Beauty teams',
  'Ecommerce brands',
  'Real estate photographers',
  'Creative agencies',
]

export default function AboutPage() {
  return (
    <Page title="About | Hub PhoenixMedia Editors">
      <SitePageLayout
        activePath="/about"
        headerContent={(
          <div className="site-page-banner">
            <p className="site-page-banner-kicker">About</p>
            <h1 className="site-page-banner-title">About Us</h1>
          </div>
        )}
      >
        <style>{`
          .about-story-section {
            position: relative;
            overflow: hidden;
            padding: 1rem 0 2.5rem;
          }
          .about-story-section::before {
            content: '';
            position: absolute;
            top: -6rem;
            left: -7rem;
            width: 22rem;
            height: 22rem;
            border-radius: 999px;
            background: radial-gradient(circle, rgba(245, 147, 0, 0.14) 0%, rgba(245, 147, 0, 0) 72%);
            pointer-events: none;
          }
          .about-story-collage {
            position: relative;
            background: #111111;
            color: #ffffff;
            padding: 0.9rem;
            box-shadow: 0 28px 56px rgba(17, 17, 17, 0.14);
            height: 100%;
          }
          .about-story-main-image {
            position: relative;
            overflow: hidden;
            aspect-ratio: 4 / 4.35;
            margin-bottom: 0.85rem;
          }
          .about-story-main-image img,
          .about-story-mini-image img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
          }
          .about-story-badge {
            position: absolute;
            left: 1rem;
            bottom: 1rem;
            display: inline-flex;
            align-items: center;
            gap: 0.6rem;
            padding: 0.75rem 0.95rem;
            background: rgba(17, 17, 17, 0.74);
            backdrop-filter: blur(10px);
            color: #ffffff;
          }
          .about-story-badge strong {
            color: #f8b24f;
            font-size: 1.05rem;
          }
          .about-story-mini-grid {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.9rem;
          }
          .about-story-mini-card {
            background: rgba(255, 255, 255, 0.06);
            padding: 0.65rem;
          }
          .about-story-mini-image {
            overflow: hidden;
            aspect-ratio: 4 / 3;
            margin-bottom: 0.65rem;
          }
          .about-story-mini-label {
            color: #f8b24f;
            font-size: 0.72rem;
            font-weight: 800;
            letter-spacing: 0.14em;
            text-transform: uppercase;
          }
          .about-story-mini-copy {
            color: rgba(255, 255, 255, 0.72);
            line-height: 1.55;
          }
          .about-story-copy {
            max-width: 44rem;
          }
          .about-story-lead {
            color: #5f5f5f;
            line-height: 1.9;
          }
          .about-story-partners {
            display: flex;
            flex-wrap: wrap;
            gap: 0.6rem;
          }
          .about-story-partner-chip {
            padding: 0.6rem 0.85rem;
            border: 1px solid #ece7e3;
            background: #fffaf5;
            color: #333333;
            font-size: 0.78rem;
            font-weight: 600;
          }
          .about-story-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 0.85rem;
          }
          .about-metrics-section {
            padding-bottom: 4rem;
          }
          .about-metric-card {
            height: 100%;
            padding: 1.25rem;
            background: #ffffff;
            border: 1px solid #ececec;
            box-shadow: 0 18px 36px rgba(17, 17, 17, 0.06);
          }
          .about-metric-label {
            color: #8a8a8a;
            font-size: 0.72rem;
            font-weight: 800;
            letter-spacing: 0.14em;
            text-transform: uppercase;
          }
          .about-metric-value {
            color: #111111;
            font-size: clamp(2rem, 3vw, 2.6rem);
            font-weight: 700;
            line-height: 1;
          }
          .about-metric-copy {
            color: #666666;
            line-height: 1.75;
          }
          .about-values-section {
            padding-top: 0;
            padding-bottom: 4.5rem;
          }
          .about-values-panel {
            background: linear-gradient(180deg, #111111 0%, #1f1a1d 100%);
            color: #ffffff;
            padding: 1.4rem;
            box-shadow: 0 26px 52px rgba(17, 17, 17, 0.12);
          }
          .about-values-panel-copy {
            color: rgba(255, 255, 255, 0.74);
            line-height: 1.85;
          }
          .about-value-card {
            height: 100%;
            padding: 1.1rem;
            border: 1px solid rgba(255, 255, 255, 0.1);
            background: rgba(255, 255, 255, 0.05);
          }
          .about-value-card h3 {
            color: #ffffff;
            font-size: 1.08rem;
          }
          .about-value-card p {
            color: rgba(255, 255, 255, 0.72);
            line-height: 1.75;
            margin-bottom: 0;
          }
          .about-timeline-shell {
            height: 100%;
            padding: 1.35rem;
            border: 1px solid #ececec;
            background: #ffffff;
            box-shadow: 0 18px 36px rgba(17, 17, 17, 0.06);
          }
          .about-timeline-list {
            display: flex;
            flex-direction: column;
            gap: 1rem;
          }
          .about-timeline-item {
            display: grid;
            grid-template-columns: 5rem 1fr;
            gap: 1rem;
            align-items: start;
            padding-top: 1rem;
            border-top: 1px solid #efefef;
          }
          .about-timeline-item:first-child {
            border-top: 0;
            padding-top: 0;
          }
          .about-timeline-year {
            color: #f59300;
            font-size: 0.8rem;
            font-weight: 800;
            letter-spacing: 0.14em;
            text-transform: uppercase;
          }
          .about-timeline-title {
            color: #111111;
            font-size: 1.08rem;
          }
          .about-timeline-copy {
            color: #666666;
            line-height: 1.75;
            margin-bottom: 0;
          }
          .about-workflow-section {
            padding: 4rem 0;
            background: #111111;
            color: #ffffff;
          }
          .about-workflow-copy {
            max-width: 40rem;
            color: rgba(255, 255, 255, 0.74);
            line-height: 1.85;
          }
          .about-workflow-card {
            height: 100%;
            padding: 1.25rem;
            border: 1px solid rgba(255, 255, 255, 0.1);
            background: rgba(255, 255, 255, 0.05);
          }
          .about-workflow-step {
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
          }
          .about-workflow-card h3 {
            color: #ffffff;
            font-size: 1.08rem;
          }
          .about-workflow-card p {
            color: rgba(255, 255, 255, 0.72);
            line-height: 1.8;
            margin-bottom: 0;
          }
          .about-cta-section {
            padding-bottom: 5rem;
          }
          .about-cta-card {
            background: linear-gradient(180deg, #111111 0%, #1f1a1d 100%);
            color: #ffffff;
            padding: 1.5rem;
            box-shadow: 0 30px 60px rgba(17, 17, 17, 0.14);
          }
          .about-cta-copy {
            color: rgba(255, 255, 255, 0.74);
            line-height: 1.85;
          }
          @media (max-width: 991.98px) {
            .about-story-section,
            .about-metrics-section,
            .about-values-section,
            .about-cta-section {
              padding-bottom: 3.5rem;
            }
            .about-workflow-section {
              padding: 3.5rem 0;
            }
          }
          @media (max-width: 767.98px) {
            .about-story-collage,
            .about-values-panel,
            .about-timeline-shell,
            .about-metric-card,
            .about-workflow-card,
            .about-cta-card {
              padding: 1rem;
            }
            .about-story-mini-grid {
              grid-template-columns: 1fr;
            }
            .about-timeline-item {
              grid-template-columns: 1fr;
              gap: 0.45rem;
            }
          }
        `}</style>

        <section className="about-story-section">
          <div className="container px-md-5">
            <div className="row g-4 g-lg-5 align-items-stretch">
              <div className="col-lg-5">
                <div className="about-story-collage">
                  <div className="about-story-main-image">
                    <img src="/assets/img/about-us/detail.jpeg" alt="Editing detail showcase" />
                    <div className="about-story-badge">
                      <strong>24/7</strong>
                      <span>Global communication support</span>
                    </div>
                  </div>
                  <div className="about-story-mini-grid">
                    <div className="about-story-mini-card">
                      <div className="about-story-mini-image">
                        <img src="/assets/img/about-us/before-image.png" alt="Image preparation sample" />
                      </div>
                      <p className="about-story-mini-label mb-2">Consistency</p>
                      <p className="about-story-mini-copy mb-0">A workflow built to keep color, tone, and cleanup more consistent across full projects.</p>
                    </div>
                    <div className="about-story-mini-card">
                      <div className="about-story-mini-image">
                        <img src="/assets/img/about-us/after-image.png" alt="Final editing showcase" />
                      </div>
                      <p className="about-story-mini-label mb-2">Delivery</p>
                      <p className="about-story-mini-copy mb-0">Professional output shaped around client-ready results and smoother post-production handoff.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-7">
                <div className="about-story-copy">
                  <p className="text-warning text-uppercase fw-bold mb-2">Who We Are</p>
                  <h2 className="fs-2 fs-md-5 mb-3">Professional editing support built for photographers who need quality, consistency, and a team they can trust for the long run.</h2>
                  <p className="about-story-lead mb-3">Hub PhoenixMedia Editors is a professional photo and video editing company based in Mumbai, India, serving photographers, studios, and creative teams across different markets and time zones.</p>
                  <p className="about-story-lead mb-3">Since 2017, we have focused on helping clients save time on post-production without losing the style, polish, and reliability that their own brand depends on.</p>
                  <p className="about-story-lead mb-4">From wedding batches to portrait retouching, ecommerce cleanup, and real estate enhancement, our work is built around practical support, cleaner workflow, and edits that stay true to the look each client wants to protect.</p>

                  <div className="about-story-partners mb-4">
                    {partnerTypes.map((partner) => (
                      <span className="about-story-partner-chip" key={partner}>{partner}</span>
                    ))}
                  </div>

                  <div className="about-story-actions">
                    <Link className="btn btn-dark rounded-0 px-4 py-3 fw-bold text-uppercase" to="/contact">Start Free Trial</Link>
                    <Link className="btn btn-outline-dark rounded-0 px-4 py-3 fw-bold text-uppercase" to="/portfolio">View Portfolio</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="about-metrics-section">
          <div className="container px-md-5">
            <div className="row g-4">
              {companyMetrics.map((item) => (
                <div className="col-md-6 col-xl-3" key={item.label}>
                  <div className="about-metric-card">
                    <p className="about-metric-label mb-2">{item.label}</p>
                    <p className="about-metric-value mb-3">{item.value}</p>
                    <p className="about-metric-copy mb-0">{item.copy}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="about-values-section">
          <div className="container px-md-5">
            <div className="row g-4 g-lg-5 align-items-stretch">
              <div className="col-lg-7">
                <div className="about-values-panel h-100">
                  <p className="text-warning text-uppercase fw-bold mb-2">What Guides Us</p>
                  <h2 className="fs-2 fs-md-4 text-white mb-3">The company is built around clear workflow, dependable communication, and edits that feel aligned with the client instead of outsourced.</h2>
                  <p className="about-values-panel-copy mb-4">We understand that photographers are not just outsourcing labor. They are trusting someone else with their style, delivery reputation, and client experience. That is why every part of our process is designed to reduce friction and protect consistency.</p>
                  <div className="row g-3">
                    {valueCards.map((item) => (
                      <div className="col-md-6" key={item.title}>
                        <div className="about-value-card">
                          <h3 className="mb-2">{item.title}</h3>
                          <p>{item.copy}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="col-lg-5">
                <div className="about-timeline-shell h-100">
                  <p className="text-warning text-uppercase fw-bold mb-2">Growth Timeline</p>
                  <h2 className="fs-3 mb-4">How the team has grown into a more complete editing support system.</h2>
                  <div className="about-timeline-list">
                    {timelineMoments.map((item) => (
                      <div className="about-timeline-item" key={`${item.year}-${item.title}`}>
                        <p className="about-timeline-year mb-0">{item.year}</p>
                        <div>
                          <h3 className="about-timeline-title mb-2">{item.title}</h3>
                          <p className="about-timeline-copy">{item.copy}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="about-workflow-section">
          <div className="container px-md-5">
            <div className="row g-4 mb-4 mb-md-5">
              <div className="col-lg-8">
                <p className="text-warning text-uppercase fw-bold mb-2">How We Work</p>
                <h2 className="fs-2 fs-md-5 text-white mb-3">A workflow designed to stay simple for the client, even when project volume starts getting heavy.</h2>
                <p className="about-workflow-copy mb-0">We keep the process structured enough for consistency and flexible enough to adapt to different shooting styles, review habits, and delivery timelines.</p>
              </div>
            </div>
            <div className="row g-4">
              {workflowSteps.map((item) => (
                <div className="col-md-6 col-xl-3" key={item.step}>
                  <div className="about-workflow-card">
                    <span className="about-workflow-step">{item.step}</span>
                    <h3 className="mb-2">{item.title}</h3>
                    <p>{item.copy}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="about-cta-section">
          <div className="container px-md-5">
            <div className="about-cta-card">
              <div className="row g-4 align-items-center">
                <div className="col-lg-8">
                  <p className="text-warning text-uppercase fw-bold mb-2">Ready To Work Together</p>
                  <h2 className="fs-2 fs-md-4 text-white mb-3">If you need a post-production partner that can adapt to your style and support long-term growth, we are ready to start with a simple trial.</h2>
                  <p className="about-cta-copy mb-0">Send a few images, share your reference, and let us show how the workflow can fit your editing process without making the handoff feel complicated.</p>
                </div>
                <div className="col-lg-4 d-flex flex-wrap gap-3 justify-content-lg-end">
                  <Link className="btn btn-warning rounded-0 px-4 py-3 fw-bold text-uppercase" to="/contact">Start Free Trial</Link>
                  <Link className="btn btn-outline-light rounded-0 px-4 py-3 fw-bold text-uppercase" to="/portfolio">See Portfolio</Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </SitePageLayout>
    </Page>
  )
}
