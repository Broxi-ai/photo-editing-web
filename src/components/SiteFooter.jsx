import { Link } from 'react-router-dom'

const footerNavigationItems = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Quotation', to: '/quotation' },
  { label: 'Contact Us', to: '/contact' },
]

export default function SiteFooter({ id = 'footer' }) {
  return (
    <>
      <style>{`
        .site-footer-quick-links {
          margin: 0;
          padding: 0;
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.7rem;
        }
        .site-footer-quick-links a {
          color: #d6d3ce;
          text-decoration: none;
          transition: color 0.2s ease, transform 0.2s ease;
        }
        .site-footer-quick-links a:hover,
        .site-footer-quick-links a:focus-visible {
          color: #ffffff;
          transform: translateX(3px);
        }
        .site-footer-brand {
          display: inline-block;
          width: clamp(4.5rem, 8vw, 6rem);
        }
        .site-footer-brand-logo {
          width: 100%;
          height: auto;
          display: block;
        }
      `}</style>
      <footer className="bg-footer-black" id={id}>
        <div className="container py-6 py-md-7 px-md-5">
          <div className="row g-4 g-lg-5 align-items-start">
            <div className="col-lg-5">
              <div className="mb-4 d-inline-block">
                <Link className="navbar-brand pt-0 site-footer-brand" to="/">
                  <img className="site-footer-brand-logo" src="/assets/img/home/logo.png" alt="Hub PhoenixMedia logo" />
                </Link>
              </div>
              <h3 className="text-white mb-3">Professional photo and video editing support for photographers worldwide.</h3>
              <p className="text-300 mb-4">Send a few RAW images, share your style reference, and start with a free trial before moving into full editing batches.</p>
              <div className="d-flex flex-wrap gap-3 align-items-center">
                <Link className="btn btn-warning rounded-0 px-4 py-2 fw-bold text-uppercase" to="/contact">Start Free Trial</Link>
                <Link className="btn btn-outline-light rounded-0 px-4 py-2 fw-bold text-uppercase" to="/contact">Contact Us</Link>
                <p className="mb-0 text-300">Thanks &amp; Regards, Hitesh Gawai</p>
              </div>
            </div>
            <div className="col-lg-7">
              <div className="row g-3">
                <div className="col-sm-4">
                  <p className="text-warning text-uppercase fw-bold fs--2 mb-2">Quick Links</p>
                  <ul className="site-footer-quick-links">
                    {footerNavigationItems.map((item) => (
                      <li key={item.to}>
                        <Link to={item.to}>{item.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="col-sm-4">
                  <p className="text-warning text-uppercase fw-bold fs--2 mb-2">Email</p>
                  <p className="mb-2"><a className="text-200 text-decoration-none" href="mailto:info@photoeditorsservice.com">info@photoeditorsservice.com</a></p>
                  <p className="mb-0"><a className="text-200 text-decoration-none" href="mailto:hitesh@photoeditorsservice.com">hitesh@photoeditorsservice.com</a></p>
                </div>
                <div className="col-sm-4">
                  <p className="text-warning text-uppercase fw-bold fs--2 mb-2">Phone / WhatsApp</p>
                  <p className="mb-2"><a className="text-200 text-decoration-none" href="tel:+919987145759">+91 9987145759</a></p>
                  <p className="text-warning text-uppercase fw-bold fs--2 mb-2 mt-4">Location</p>
                  <p className="text-300 mb-0">Mumbai, India</p>
                </div>
                <div className="col-12 pt-2">
                  <p className="text-warning text-uppercase fw-bold fs--2 mb-2">Website</p>
                  <p className="mb-0"><a className="text-200 text-decoration-none" href="https://www.photoeditorsservice.com" target="_blank" rel="noreferrer">www.photoeditorsservice.com</a></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
      <section className="bg-black py-0">
        <div className="container px-md-5">
          <div className="row g-0 justify-content-md-between justify-content-evenly py-4">
            <div className="col-12 col-sm-8 col-md-6 col-lg-auto text-center text-md-start">
              <p className="fs--1 my-2 fw-light text-100">All rights reserved for Hub PhoenixMedia Editors, 2026</p>
            </div>
            <div className="col-12 col-sm-8 col-md-6">
              <p className="fs--1 fw-light my-2 text-center text-md-end text-100">Professional photo and video editing support for photographers worldwide.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
