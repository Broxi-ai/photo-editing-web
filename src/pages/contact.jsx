import { useState } from 'react'
import { Link } from 'react-router-dom'
import Page from '../components/Page.jsx'
import SitePageLayout from '../components/SitePageLayout.jsx'

const contactChannels = [
  {
    label: 'Email',
    value: 'info@photoeditorsservice.com',
    copy: 'Best for quotation requests, sample files, project details, and longer editing discussions.',
    href: 'mailto:info@photoeditorsservice.com?subject=Contact%20Request',
  },
  {
    label: 'Phone',
    value: '+91 9987145759',
    copy: 'A direct option for discussing turnaround, workflow, and production support.',
    href: 'tel:+919987145759',
  },
  {
    label: 'WhatsApp',
    value: 'Chat With The Team',
    copy: 'Useful for quick questions, active project follow-up, and simpler daily communication.',
    href: 'https://wa.me/919987145759',
  },
]

const serviceOptions = [
  'Wedding Photo Editing',
  'Fashion & Beauty Retouching',
  'Headshot & Portrait Retouching',
  'Product & Ecommerce Editing',
  'Real Estate Editing',
  'Video Editing',
  'Other',
]

const studioDetails = [
  {
    label: 'Location',
    value: 'Mumbai, Maharashtra, India',
    copy: 'Our production base is in Mumbai while we support photographers and brands in multiple regions.',
  },
  {
    label: 'Time Zone',
    value: 'IST (UTC+5:30)',
    copy: 'Helpful for coordinating review windows, delivery timing, and regular communication.',
  },
  {
    label: 'Support Style',
    value: 'Email, Phone, WhatsApp',
    copy: 'Choose the contact method that matches how you already manage your projects.',
  },
]

const initialFormState = {
  name: '',
  email: '',
  phone: '',
  service: '',
  message: '',
}

export default function ContactPage() {
  const [formData, setFormData] = useState(initialFormState)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({
      ...current,
      [name]: value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const subject = `Contact Request - ${formData.service || 'Editing Inquiry'}`
    const bodyLines = [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Phone / WhatsApp: ${formData.phone || 'Not provided'}`,
      `Service Needed: ${formData.service || 'Not selected'}`,
      '',
      'Project Message:',
      formData.message,
    ]

    window.location.href = `mailto:info@photoeditorsservice.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`
  }

  return (
    <Page title="Contact | Hub PhoenixMedia Editors">
      <SitePageLayout
        activePath="/contact"
        headerContent={(
          <div className="site-page-banner">
            <p className="site-page-banner-kicker">Contact</p>
            <h1 className="site-page-banner-title">Contact Us</h1>
          </div>
        )}
      >
        <style>{`
          .contact-hero-section {
            position: relative;
            overflow: hidden;
            padding: 1rem 0 2.5rem;
          }
          .contact-hero-section::before {
            content: '';
            position: absolute;
            top: -7rem;
            left: -7rem;
            width: 24rem;
            height: 24rem;
            border-radius: 999px;
            background: radial-gradient(circle, rgba(245, 147, 0, 0.14) 0%, rgba(245, 147, 0, 0) 72%);
            pointer-events: none;
          }
          .contact-hero-lead {
            color: #666666;
            line-height: 1.9;
          }
          .contact-chip-list {
            display: flex;
            flex-wrap: wrap;
            gap: 0.65rem;
          }
          .contact-chip {
            padding: 0.65rem 0.95rem;
            border: 1px solid #ece7e3;
            background: #fffaf5;
            color: #333333;
            font-size: 0.78rem;
            font-weight: 700;
          }
          .contact-action-row {
            display: flex;
            flex-wrap: wrap;
            gap: 0.85rem;
          }
          .contact-hero-panel {
            height: 100%;
            padding: 1.2rem;
            background: linear-gradient(180deg, #111111 0%, #1f1a1d 100%);
            color: #ffffff;
            box-shadow: 0 28px 56px rgba(17, 17, 17, 0.12);
          }
          .contact-hero-panel-copy {
            color: rgba(255, 255, 255, 0.74);
            line-height: 1.85;
          }
          .contact-main-section {
            padding-bottom: 2.5rem;
          }
          .contact-form-card {
            height: 100%;
            padding: 1.3rem;
            background: #ffffff;
            border: 1px solid #ececec;
            box-shadow: 0 22px 44px rgba(17, 17, 17, 0.06);
          }
          .contact-form-copy {
            color: #666666;
            line-height: 1.85;
          }
          .contact-form-label {
            display: block;
            margin-bottom: 0.45rem;
            color: #555555;
            font-size: 0.78rem;
            font-weight: 800;
            letter-spacing: 0.08em;
            text-transform: uppercase;
          }
          .contact-form-input,
          .contact-form-select,
          .contact-form-textarea {
            width: 100%;
            border: 1px solid #e6e0da;
            background: #fffdfb;
            color: #1f1f1f;
            padding: 0.9rem 1rem;
            font-size: 0.98rem;
            line-height: 1.5;
            transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
          }
          .contact-form-input:focus,
          .contact-form-select:focus,
          .contact-form-textarea:focus {
            outline: none;
            border-color: #f59300;
            box-shadow: 0 0 0 3px rgba(245, 147, 0, 0.12);
            background: #ffffff;
          }
          .contact-form-textarea {
            min-height: 9rem;
            resize: vertical;
          }
          .contact-form-note {
            padding: 0.95rem 1rem;
            background: #fff7eb;
            border: 1px solid #f1dfc3;
            color: #5b5348;
            line-height: 1.75;
          }
          .contact-form-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 0.85rem;
          }
          .contact-channel-list {
            display: grid;
            gap: 0.9rem;
          }
          .contact-channel-card {
            display: block;
            padding: 1rem;
            border: 1px solid rgba(255, 255, 255, 0.12);
            background: rgba(255, 255, 255, 0.05);
            color: #ffffff;
            text-decoration: none;
            transition: background 0.2s ease, transform 0.2s ease;
          }
          .contact-channel-card:hover,
          .contact-channel-card:focus-visible {
            background: rgba(255, 255, 255, 0.09);
            color: #ffffff;
            transform: translateY(-2px);
          }
          .contact-channel-label {
            display: block;
            color: #f8b24f;
            font-size: 0.72rem;
            font-weight: 800;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            margin-bottom: 0.45rem;
          }
          .contact-channel-value {
            display: block;
            color: #ffffff;
            font-size: 1.08rem;
            font-weight: 700;
            line-height: 1.4;
            margin-bottom: 0.45rem;
          }
          .contact-channel-copy {
            margin-bottom: 0;
            color: rgba(255, 255, 255, 0.74);
            line-height: 1.75;
          }
          .contact-map-section {
            padding: 0 0 3.5rem;
          }
          .contact-map-frame {
            width: 100%;
            min-height: 19rem;
            border: 0;
            display: block;
          }
          .contact-map-card {
            height: 100%;
            padding: 1.3rem;
            background: #fff8ee;
            border: 1px solid #f0e2cf;
            box-shadow: 0 22px 44px rgba(17, 17, 17, 0.06);
          }
          .contact-map-copy {
            color: #5f5f5f;
            line-height: 1.85;
          }
          .contact-detail-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 0.9rem;
          }
          .contact-detail-card {
            padding: 1rem;
            background: #ffffff;
            border: 1px solid #efe0ca;
          }
          .contact-detail-label {
            color: #8a8a8a;
            font-size: 0.72rem;
            font-weight: 800;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            margin-bottom: 0.35rem;
          }
          .contact-detail-value {
            color: #111111;
            font-size: 1.02rem;
            font-weight: 700;
            line-height: 1.45;
            margin-bottom: 0.35rem;
          }
          .contact-detail-copy {
            color: #5f5f5f;
            line-height: 1.75;
            margin-bottom: 0;
          }
          @media (max-width: 991.98px) {
            .contact-hero-section,
            .contact-main-section,
            .contact-map-section {
              padding-bottom: 2.5rem;
            }
          }
          @media (max-width: 767.98px) {
            .contact-hero-panel,
            .contact-form-card,
            .contact-map-card {
              padding: 1rem;
            }
            .contact-form-actions,
            .contact-action-row {
              flex-direction: column;
            }
            .contact-detail-grid {
              grid-template-columns: 1fr;
            }
            .contact-map-frame {
              min-height: 16rem;
            }
          }
        `}</style>

        <section className="contact-hero-section">
          <div className="container px-md-5">
            <div className="row g-4 g-lg-5 align-items-stretch">
              <div className="col-lg-7">
                <div>
                  <p className="text-warning text-uppercase fw-bold mb-2">Let&apos;s Talk</p>
                  <h2 className="fs-2 fs-md-5 mb-3">Contact form, quick links, and location map in a shorter page layout.</h2>
                  <p className="contact-hero-lead mb-4">Use the form below for project details, or reach us directly by email, phone, or WhatsApp if you want a faster conversation.</p>

                  <div className="contact-chip-list mb-4">
                    <span className="contact-chip">Wedding editing</span>
                    <span className="contact-chip">Retouching support</span>
                    <span className="contact-chip">Ecommerce cleanup</span>
                    <span className="contact-chip">Video finishing</span>
                  </div>

                  <div className="contact-action-row">
                    <a className="btn btn-dark rounded-0 px-4 py-3 fw-bold text-uppercase" href="#contact-form">Open Contact Form</a>
                    <Link className="btn btn-outline-dark rounded-0 px-4 py-3 fw-bold text-uppercase" to="/quotation">See Quotation</Link>
                  </div>
                </div>
              </div>

              <div className="col-lg-5">
                <div className="contact-hero-panel">
                  <p className="text-warning text-uppercase fw-bold mb-2">Quick Contact</p>
                  <h2 className="fs-3 text-white mb-3">Pick the fastest way to reach the team.</h2>
                  <p className="contact-hero-panel-copy mb-4">Email works best for full project briefs. WhatsApp and phone are useful for quicker questions.</p>
                  <div className="contact-channel-list">
                    {contactChannels.map((item) => (
                      <a
                        className="contact-channel-card"
                        href={item.href}
                        key={item.label}
                        target={item.href.startsWith('https://') ? '_blank' : undefined}
                        rel={item.href.startsWith('https://') ? 'noreferrer' : undefined}
                      >
                        <span className="contact-channel-label">{item.label}</span>
                        <span className="contact-channel-value">{item.value}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-main-section" id="contact-form">
          <div className="container px-md-5">
            <div className="row g-4 align-items-stretch">
              <div className="col-12">
                <div className="contact-form-card">
                  <p className="text-warning text-uppercase fw-bold mb-2">Send Your Inquiry</p>
                  <div className="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4">
                    <div>
                      <h2 className="fs-2 fs-md-4 mb-2">A simpler contact form with only the essentials.</h2>
                      <p className="contact-form-copy mb-0">The email button opens your mail app with the message already prepared.</p>
                    </div>
                    <Link className="btn btn-outline-dark rounded-0 px-4 py-3 fw-bold text-uppercase" to="/quotation">See Pricing</Link>
                  </div>

                  <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="contact-form-label" htmlFor="contact-name">Name</label>
                        <input
                          id="contact-name"
                          name="name"
                          className="contact-form-input"
                          type="text"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="contact-form-label" htmlFor="contact-email">Email</label>
                        <input
                          id="contact-email"
                          name="email"
                          className="contact-form-input"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="contact-form-label" htmlFor="contact-phone">Phone / WhatsApp</label>
                        <input
                          id="contact-phone"
                          name="phone"
                          className="contact-form-input"
                          type="text"
                          value={formData.phone}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="contact-form-label" htmlFor="contact-service">Service Needed</label>
                        <select
                          id="contact-service"
                          name="service"
                          className="contact-form-select"
                          value={formData.service}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Select a service</option>
                          {serviceOptions.map((option) => (
                            <option key={option} value={option}>{option}</option>
                          ))}
                        </select>
                      </div>
                      <div className="col-12">
                        <label className="contact-form-label" htmlFor="contact-message">Project Message</label>
                        <textarea
                          id="contact-message"
                          name="message"
                          className="contact-form-textarea"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell us about the project, editing expectations, references, and anything else that will help."
                          required
                        />
                      </div>
                    </div>

                    <div className="contact-form-note mt-3">
                      Attachments such as RAW samples, JPEG references, or style notes can be added directly after your email app opens.
                    </div>

                    <div className="contact-form-actions mt-4">
                      <button className="btn btn-dark rounded-0 px-4 py-3 fw-bold text-uppercase" type="submit">Send By Email</button>
                      <a className="btn btn-outline-dark rounded-0 px-4 py-3 fw-bold text-uppercase" href="https://wa.me/919987145759" target="_blank" rel="noreferrer">Chat On WhatsApp</a>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-map-section">
          <div className="container px-md-5">
            <div className="contact-map-card">
              <div className="row g-3 align-items-end mb-4">
                <div className="col-lg-8">
                  <p className="text-warning text-uppercase fw-bold mb-2">Location & Support</p>
                  <h2 className="fs-2 fs-md-4 mb-2">Compact map section with studio details.</h2>
                  <p className="contact-map-copy mb-0">The map stays on the page, but the section is shorter and easier to scan now.</p>
                </div>
                <div className="col-lg-4 d-flex justify-content-lg-end">
                  <a className="btn btn-dark rounded-0 px-4 py-3 fw-bold text-uppercase" href="https://www.google.com/maps/search/Mumbai,+Maharashtra,+India" target="_blank" rel="noreferrer">Open In Google Maps</a>
                </div>
              </div>

              <div className="contact-detail-grid mb-4">
                {studioDetails.map((item) => (
                  <div className="contact-detail-card" key={item.label}>
                    <p className="contact-detail-label">{item.label}</p>
                    <p className="contact-detail-value">{item.value}</p>
                    <p className="contact-detail-copy">{item.copy}</p>
                  </div>
                ))}
              </div>

              <iframe
                className="contact-map-frame"
                title="Hub PhoenixMedia Editors location map"
                src="https://www.google.com/maps?q=Mumbai%2C%20Maharashtra%2C%20India&z=11&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </section>
      </SitePageLayout>
    </Page>
  )
}
