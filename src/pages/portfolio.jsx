import { Link } from 'react-router-dom'
import Page from '../components/Page.jsx'
import SitePageLayout from '../components/SitePageLayout.jsx'
import { serviceShowcases } from '../data/serviceShowcases.js'

export default function PortfolioPage() {
  return (
    <Page title="Portfolio | Editing Portfolio">
      <SitePageLayout
        activePath="/portfolio"
        headerContent={(
          <div className="site-page-banner">
            <p className="site-page-banner-kicker">Portfolio</p>
            <h1 className="site-page-banner-title">Editing Portfolio</h1>
          </div>
        )}
      >
        <style>{`
          .portfolio-services-section {
            position: relative;
            overflow: hidden;
            padding: 1rem 0 5rem;
          }
          .portfolio-services-section::before {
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
          .portfolio-services-intro {
            max-width: 46rem;
          }
          .portfolio-services-copy {
            color: #646464;
            line-height: 1.85;
          }
          .portfolio-service-card {
            height: 100%;
            background: #ffffff;
            border: 1px solid #ececec;
            box-shadow: 0 22px 44px rgba(17, 17, 17, 0.06);
            overflow: hidden;
            transition: transform 0.2s ease, box-shadow 0.2s ease;
          }
          .portfolio-service-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 28px 48px rgba(17, 17, 17, 0.1);
          }
          .portfolio-service-media {
            position: relative;
            aspect-ratio: 16 / 11;
            overflow: hidden;
            background: #111111;
          }
          .portfolio-service-media img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
          }
          .portfolio-service-media-overlay {
            position: absolute;
            inset: auto 0 0 0;
            padding: 1rem 1.1rem;
            background: linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.76) 100%);
          }
          .portfolio-service-media-label {
            margin-bottom: 0;
            color: #ffffff;
            font-size: 1rem;
            font-weight: 700;
          }
          .portfolio-service-body {
            padding: 1.35rem;
          }
          .portfolio-service-eyebrow {
            color: #f59300;
            font-size: 0.72rem;
            font-weight: 800;
            letter-spacing: 0.16em;
            text-transform: uppercase;
          }
          .portfolio-service-title {
            color: #111111;
            font-size: 1.25rem;
            line-height: 1.35;
          }
          .portfolio-service-description {
            color: #676767;
            line-height: 1.8;
          }
          .portfolio-service-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 0.55rem;
            margin: 0 0 1.15rem;
            padding: 0;
            list-style: none;
          }
          .portfolio-service-tag {
            padding: 0.45rem 0.75rem;
            background: #f7f7f7;
            border: 1px solid #ececec;
            color: #444444;
            font-size: 0.75rem;
          }
          .portfolio-service-footer {
            display: flex;
            align-items: center;
            justify-content: flex-end;
            gap: 1rem;
            border-top: 1px solid #ececec;
            padding-top: 1rem;
          }
          @media (max-width: 767.98px) {
            .portfolio-services-section {
              padding-bottom: 4rem;
            }
            .portfolio-service-body {
              padding: 1.05rem;
            }
            .portfolio-service-footer {
              align-items: flex-start;
              flex-direction: column;
            }
          }
        `}</style>
        <section className="portfolio-services-section">
          <div className="container px-md-5">
            <div className="row align-items-end g-4 mb-4 mb-md-5">
              <div className="col-lg-8">
                <div className="portfolio-services-intro">
                  <p className="text-warning text-uppercase fw-bold mb-2">Portfolio Categories</p>
                  <h2 className="fs-2 fs-md-5 mb-3">Browse every editing portfolio and open a dedicated page for each category.</h2>
                  <p className="portfolio-services-copy mb-0">Each category below leads to its own portfolio page, where visitors can review a stronger collection of sample work for that editing style.</p>
                </div>
              </div>
            </div>
            <div className="row g-4">
              {serviceShowcases.map((service) => (
                <div className="col-lg-6" key={service.id}>
                  <article className="portfolio-service-card">
                    <div className="portfolio-service-media">
                      <img src={service.cover ?? service.samples[0]?.after ?? service.samples[0]?.detail} alt={`${service.label} service preview`} />
                      <div className="portfolio-service-media-overlay">
                        <p className="portfolio-service-media-label">{service.label}</p>
                      </div>
                    </div>
                    <div className="portfolio-service-body">
                      <p className="portfolio-service-eyebrow mb-2">{service.label} Portfolio</p>
                      <h3 className="portfolio-service-title mb-3">{service.title}</h3>
                      <p className="portfolio-service-description mb-4">{service.description}</p>
                      <ul className="portfolio-service-tags">
                        {service.includes.slice(0, 4).map((item) => (
                          <li className="portfolio-service-tag" key={item}>{item}</li>
                        ))}
                      </ul>
                      <div className="portfolio-service-footer">
                        <Link className="btn btn-dark rounded-0 px-4 py-2 fw-bold text-uppercase" to={`/portfolio/${service.id}`}>Open Portfolio</Link>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>
      </SitePageLayout>
    </Page>
  )
}
