import { Link } from "react-router-dom";
import {
  ArrowLeftRight,
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Headphones,
  Library,
  LockKeyhole,
  Mail,
  MapPin,
  Phone,
  Quote,
  RefreshCw,
  Search,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";
import "./Home.css";

const stats = [
  { icon: BookOpen, value: "1,250+", label: "Total Books" },
  { icon: Users, value: "850+", label: "Registered Students" },
  { icon: ArrowLeftRight, value: "620+", label: "Books Issued" },
  { icon: CheckCircle2, value: "630+", label: "Available Books" },
];

const overviewFeatures = [
  { icon: BookOpenCheck, title: "Easy Management", description: "Handle books, students, and transactions effortlessly." },
  { icon: Search, title: "Fast Search", description: "Find books quickly with advanced search." },
  { icon: LockKeyhole, title: "Secure Records", description: "Keep your data safe and well organized." },
];

const steps = [
  { icon: Search, title: "Search Books", description: "Find your favorite books from our vast collection." },
  { icon: BookOpen, title: "Borrow Books", description: "Request and borrow books with ease." },
  { icon: RefreshCw, title: "Return Books", description: "Return books and keep your account updated." },
];

const benefits = [
  { icon: Zap, title: "Easy Access", description: "Get what you need with minimal effort." },
  { icon: ShieldCheck, title: "Reliable & Secure", description: "Your data is always protected." },
  { icon: Headphones, title: "24/7 Support", description: "We're here to help anytime." },
];

function Brand() {
  return (
    <Link to="/" className="landing-brand" aria-label="LibraryHub home">
      <span className="landing-brand-mark"><Library aria-hidden="true" /></span>
      <span>LibraryHub</span>
    </Link>
  );
}

export default function Home() {
  return (
    <div className="landing-page">
      <header className="landing-header">
        <div className="landing-container landing-nav">
          <Brand />
          <nav aria-label="Main navigation">
            <a className="active" href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="landing-hero">
          <div className="landing-hero-orb landing-hero-orb-one" />
          <div className="landing-hero-orb landing-hero-orb-two" />
          <div className="landing-container landing-hero-grid">
            <div className="landing-hero-copy">
              <div className="landing-eyebrow"><GraduationCap aria-hidden="true" /> Final Year Project 2026</div>
              <h1>Smart <span>Library</span><br /><span>Management</span> System</h1>
              <p>
                A modern web-based Library Management System for managing books,
                students, categories, and book borrowing with separate admin and
                student portals.
              </p>
              <div className="landing-hero-actions">
                <Link className="landing-button landing-button-primary" to="/login/admin">
                  Enter Admin Panel <ArrowRight aria-hidden="true" />
                </Link>
                <Link className="landing-button landing-button-outline" to="/login/student">
                  <GraduationCap aria-hidden="true" /> Student Portal
                </Link>
              </div>
            </div>
            <div className="landing-hero-visual" aria-hidden="true">
              <div className="landing-hero-ring"><img src="/landing-library-hero.png" alt="" /></div>
            </div>
          </div>

          <div className="landing-container landing-stats">
            {stats.map(({ icon: Icon, value, label }) => (
              <div className="landing-stat" key={label}>
                <Icon aria-hidden="true" /><strong>{value}</strong><span>{label}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="landing-section landing-overview">
          <div className="landing-container landing-overview-grid">
            <div className="landing-section-copy">
              <div className="landing-kicker">About LibraryHub</div>
              <h2>Library Overview</h2>
              <p>Manage your library efficiently with real-time insights, track book availability, and keep records organized in one place.</p>
              <a className="landing-button landing-button-primary" href="#services">Learn More <ArrowRight aria-hidden="true" /></a>
              <div className="landing-dot-grid" aria-hidden="true" />
            </div>

            <div className="landing-overview-image-wrap">
              <div className="landing-image-bars" aria-hidden="true"><span /><span /><span /></div>
              <img className="landing-overview-image" src="/landing-library-overview.png" alt="Bright library aisle lined with books" />
              <div className="landing-floating-book" aria-hidden="true"><BookOpen /></div>
            </div>

            <div className="landing-overview-features">
              {overviewFeatures.map(({ icon: Icon, title, description }) => (
                <div className="landing-mini-feature" key={title}>
                  <span><Icon aria-hidden="true" /></span>
                  <div><h3>{title}</h3><p>{description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="landing-section landing-how">
          <div className="landing-container">
            <div className="landing-centered-heading"><h2>How It Works</h2><p>Get started in just a few simple steps.</p></div>
            <div className="landing-steps">
              {steps.map(({ icon: Icon, title, description }, index) => (
                <div className="landing-step-group" key={title}>
                  <article className="landing-step-card">
                    <span className="landing-step-number">{index + 1}</span>
                    <Icon aria-hidden="true" /><h3>{title}</h3><p>{description}</p>
                  </article>
                  {index < steps.length - 1 && <ArrowRight className="landing-step-arrow" aria-hidden="true" />}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="landing-section landing-benefits">
          <div className="landing-container landing-benefits-grid">
            <div className="landing-benefits-copy">
              <div className="landing-kicker">Why Choose LibraryHub?</div>
              <h2>A Smarter Solution for a Better Library Experience</h2>
              <p>Designed to make library management simple, speedy, and secure for everyone.</p>
              <Link className="landing-button landing-button-primary" to="/login/student">Get Started <ArrowRight aria-hidden="true" /></Link>
            </div>
            <div className="landing-benefit-cards">
              {benefits.map(({ icon: Icon, title, description }) => (
                <article className="landing-benefit-card" key={title}>
                  <span><Icon aria-hidden="true" /></span><h3>{title}</h3><p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="landing-section landing-testimonials">
          <div className="landing-container">
            <div className="landing-centered-heading"><h2>What Our Users Say</h2><p>Trusted by students and educators</p></div>
            <div className="landing-testimonial-row">
              <button type="button" aria-label="Previous testimonial"><ChevronLeft /></button>
              <article className="landing-testimonial-card">
                <Quote aria-hidden="true" />
                <p>LibraryHub has made it so easy to find and borrow books. The interface is simple and super helpful!</p>
                <div className="landing-testimonial-divider" />
                <div className="landing-avatar" aria-hidden="true">AK</div>
                <div><h3>Ayesha Khan</h3><span>Student</span></div>
              </article>
              <button type="button" aria-label="Next testimonial"><ChevronRight /></button>
            </div>
            <div className="landing-slider-dots" aria-hidden="true"><span className="active" /><span /><span /></div>
          </div>
        </section>
      </main>

      <footer id="contact" className="landing-footer">
        <div className="landing-footer-wave" aria-hidden="true" />
        <div className="landing-container">
          <div className="landing-footer-grid">
            <div className="landing-footer-about">
              <Brand />
              <strong>Smart Library. Smarter Future.</strong>
              <p>A modern library management system designed for easy access and better management.</p>
              <div className="landing-socials">
                <a href="#home" aria-label="Facebook">f</a>
                <a href="#home" aria-label="Twitter">𝕏</a>
                <a href="#home" aria-label="LinkedIn">in</a>
                <a href="#home" aria-label="YouTube">▶</a>
              </div>
            </div>
            <div className="landing-footer-column">
              <h3>Quick Links</h3><a href="#home">Home</a><a href="#about">About</a><a href="#services">Services</a><a href="#contact">Contact</a>
            </div>
            <div className="landing-footer-column">
              <h3>Our Services</h3><span>Book Management</span><span>Student Management</span><span>Issue &amp; Return</span><span>Library Reports</span>
            </div>
            <div className="landing-footer-column landing-contact">
              <h3>Contact Us</h3>
              <a href="tel:+923001234567"><Phone /> +92 300 123 4567</a>
              <a href="mailto:info@libraryhub.com"><Mail /> info@libraryhub.com</a>
              <span><MapPin /> Karachi, Pakistan</span>
            </div>
          </div>
          <div className="landing-footer-bottom"><span>© 2026 LibraryHub. All Rights Reserved.</span><span>Built with <b>♥</b> for Education</span></div>
        </div>
      </footer>
    </div>
  );
}
