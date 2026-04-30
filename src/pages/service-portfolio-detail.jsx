import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import Page from '../components/Page.jsx'
import ServiceComparisonSlider from '../components/ServiceComparisonSlider.jsx'
import SitePageLayout from '../components/SitePageLayout.jsx'
import { getServiceById } from '../data/serviceShowcases.js'

function ServiceSampleCard({ serviceLabel, sample }) {
  const [compareValue, setCompareValue] = useState(50)

  return (
    <article className="service-detail-sample-card h-100">
      <div className="service-detail-sample-header">
        <div>
          <p className="service-detail-sample-kicker mb-2">Sample View</p>
          <h3 className="service-detail-sample-title mb-0">{sample.name}</h3>
        </div>
        <span className="service-detail-sample-chip">Portfolio</span>
      </div>
      <ServiceComparisonSlider
        before={sample.before}
        after={sample.after}
        compareValue={compareValue}
        onChange={setCompareValue}
        serviceLabel={serviceLabel}
        sampleName={sample.name}
      />
    </article>
  )
}

export default function ServicePortfolioDetailPage() {
  const { serviceId } = useParams()
  const service = getServiceById(serviceId)

  if (!service) {
    return <Navigate to="/portfolio" replace />
  }

  return (
    <Page title={`${service.label} | Portfolio`}>
      <SitePageLayout
        activePath="/portfolio"
        headerContent={(
          <div className="site-page-banner">
            <p className="site-page-banner-kicker">Portfolio Detail</p>
            <h1 className="site-page-banner-title">{service.label}</h1>
          </div>
        )}
      >
        <style>{`
          .service-detail-hero {
            position: relative;
            overflow: hidden;
            padding: 1rem 0 3rem;
          }
          .service-detail-hero::before {
            content: '';
            position: absolute;
            top: -5rem;
            right: -6rem;
            width: 20rem;
            height: 20rem;
            border-radius: 999px;
            background: radial-gradient(circle, rgba(245, 147, 0, 0.16) 0%, rgba(245, 147, 0, 0) 72%);
            pointer-events: none;
          }
          .service-detail-panel {
            background: #111111;
            color: #ffffff;
            padding: 1.5rem;
            height: 100%;
            box-shadow: 0 26px 52px rgba(17, 17, 17, 0.12);
          }
          .service-detail-backlink {
            display: inline-flex;
            align-items: center;
            gap: 0.55rem;
            color: #f8b24f;
            font-size: 0.76rem;
            font-weight: 800;
            letter-spacing: 0.14em;
            text-decoration: none;
            text-transform: uppercase;
          }
          .service-detail-description {
            color: rgba(255, 255, 255, 0.76);
            line-height: 1.8;
          }
          .service-detail-chip-list {
            display: flex;
            flex-wrap: wrap;
            gap: 0.6rem;
          }
          .service-detail-chip {
            padding: 0.55rem 0.85rem;
            border: 1px solid rgba(255, 255, 255, 0.12);
            background: rgba(255, 255, 255, 0.05);
            color: #ffffff;
            font-size: 0.78rem;
          }
          .service-detail-stat-card {
            height: 100%;
            padding: 1.25rem;
            border: 1px solid #ececec;
            background: #ffffff;
            box-shadow: 0 16px 32px rgba(17, 17, 17, 0.06);
          }
          .service-detail-stat-label {
            color: #888888;
            font-size: 0.72rem;
            font-weight: 800;
            letter-spacing: 0.14em;
            text-transform: uppercase;
          }
          .service-detail-stat-value {
            color: #111111;
            font-size: 1.7rem;
            font-weight: 700;
            line-height: 1.1;
          }
          .service-detail-stat-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 0.55rem;
          }
          .service-detail-stat-tag {
            padding: 0.45rem 0.75rem;
            border: 1px solid #ececec;
            background: #f7f7f7;
            color: #444444;
            font-size: 0.75rem;
            line-height: 1.4;
          }
          .service-detail-gallery {
            padding-bottom: 5rem;
          }
          .service-detail-gallery-copy {
            max-width: 40rem;
            color: #666666;
            line-height: 1.8;
          }
          .service-detail-sample-card {
            padding: 1.1rem;
            background: #ffffff;
            border: 1px solid #ececec;
            box-shadow: 0 22px 44px rgba(17, 17, 17, 0.06);
          }
          .service-detail-sample-header {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 1rem;
            margin-bottom: 1rem;
          }
          .service-detail-sample-kicker {
            color: #f59300;
            font-size: 0.72rem;
            font-weight: 800;
            letter-spacing: 0.14em;
            text-transform: uppercase;
          }
          .service-detail-sample-title {
            color: #111111;
            font-size: 1.12rem;
          }
          .service-detail-sample-chip {
            padding: 0.45rem 0.75rem;
            background: #111111;
            color: #f8b24f;
            font-size: 0.68rem;
            font-weight: 800;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            white-space: nowrap;
          }
          @media (max-width: 767.98px) {
            .service-detail-panel,
            .service-detail-stat-card,
            .service-detail-sample-card {
              padding: 1rem;
            }
            .service-detail-gallery {
              padding-bottom: 4rem;
            }
            .service-detail-sample-header {
              flex-direction: column;
            }
          }
        `}</style>
        <section className="service-detail-hero">
          <div className="container px-md-5">
            <div className="row g-4 g-lg-5 align-items-stretch">
              <div className="col-lg-7">
                <div className="service-detail-panel">
                  <Link className="service-detail-backlink mb-4" to="/portfolio">
                    <span className="fas fa-arrow-left" aria-hidden="true" />
                    Back to portfolio
                  </Link>
                  <p className="text-warning text-uppercase fw-bold mb-2">{service.label} Portfolio</p>
                  <h2 className="fs-2 fs-md-4 text-white mb-3">{service.title}</h2>
                  <p className="service-detail-description mb-4">{service.description}</p>
                  <div className="service-detail-chip-list">
                    {service.includes.map((item) => (
                      <span className="service-detail-chip" key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="col-lg-5">
                <div className="row g-3 h-100">
                  <div className="col-sm-6 col-lg-12">
                    <div className="service-detail-stat-card">
                      <p className="service-detail-stat-label mb-2">Editing Focus</p>
                      <p className="service-detail-stat-value mb-3">Key Services</p>
                      <div className="service-detail-stat-tags">
                        {service.includes.slice(0, 4).map((item) => (
                          <span className="service-detail-stat-tag" key={item}>{item}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="col-sm-6 col-lg-12">
                    <div className="service-detail-stat-card">
                      <p className="service-detail-stat-label mb-2">Portfolio Type</p>
                      <p className="service-detail-stat-value mb-2">{service.label}</p>
                      <p className="text-300 mb-0">Built to present this editing category clearly for clients and portfolio visitors.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="service-detail-gallery">
          <div className="container px-md-5">
            <div className="row g-4 mb-4 mb-md-5">
              <div className="col-lg-8">
                <p className="text-warning text-uppercase fw-bold mb-2">Portfolio Samples</p>
                <h2 className="fs-2 fs-md-5 mb-3">{service.label} portfolio samples collected in one page.</h2>
                <p className="service-detail-gallery-copy mb-0">Each sample below uses the same interactive compare layout, so visitors can review the work in a cleaner and more focused way.</p>
              </div>
            </div>
            <div className="row g-4">
              {service.samples.map((sample, index) => (
                <div className="col-lg-6" key={`${service.id}-${sample.name}-${index}`}>
                  <ServiceSampleCard serviceLabel={service.label} sample={sample} />
                </div>
              ))}
            </div>
          </div>
        </section>
      </SitePageLayout>
    </Page>
  )
}
