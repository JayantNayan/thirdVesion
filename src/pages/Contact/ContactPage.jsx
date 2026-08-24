import {
  ArrowUpRight,
  Clock3,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { motion } from "framer-motion";

import "./ContactPage.css";

const ContactPage = () => {
  return (
    <main className="contact-page">

      {/* HERO */}
      <section className="contact-page-hero">

        <div className="contact-page-hero-image">
          <img
            src="https://images.pexels.com/photos/3845767/pexels-photo-3845767.jpeg?auto=compress&cs=tinysrgb&w=2200"
            alt="Modern dental consultation"
          />

          <div className="contact-page-hero-overlay" />
        </div>

        <div className="contact-page-hero-content">

          <motion.span
            className="contact-page-kicker"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            GET IN TOUCH
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            We'd love
            <br />
            <em>to hear from you.</em>
          </motion.h1>

          <motion.p
            className="contact-page-hero-copy"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.25,
            }}
          >
            Questions, appointments or simply
            want to know more? Our team is here
            to help.
          </motion.p>

        </div>

        <div className="contact-page-hero-meta">
          <span>OAK & IVORY · DENTAL STUDIO</span>

          <span>BENGALURU · INDIA</span>

          <a href="#contact-form">
            Send a message
            <ArrowUpRight size={12} />
          </a>
        </div>

      </section>


      {/* CONTACT INFORMATION */}
      <section className="contact-page-info">

        <div className="contact-page-info-inner">

          <div className="contact-page-info-intro">

            <span className="contact-page-label">
              CONTACT
            </span>

            <h2>
              Let's talk
              <br />
              <em>about your smile.</em>
            </h2>

            <p>
              Whether you're visiting us for the
              first time or have a question about
              your appointment, we're here to help.
            </p>

          </div>


          <div className="contact-page-details">

            <div className="contact-page-detail">

              <div className="contact-page-detail-icon">
                <MapPin size={14} />
              </div>

              <div>
                <span>VISIT US</span>

                <strong>
                  Oak & Ivory Dental Studio
                </strong>

                <p>
                  42 Indiranagar, 100 Feet Road
                  <br />
                  Bengaluru, India
                </p>
              </div>

            </div>


            <div className="contact-page-detail">

              <div className="contact-page-detail-icon">
                <Phone size={14} />
              </div>

              <div>
                <span>CALL</span>

                <a href="tel:+919876543210">
                  +91 98765 43210
                </a>
              </div>

            </div>


            <div className="contact-page-detail">

              <div className="contact-page-detail-icon">
                <Mail size={14} />
              </div>

              <div>
                <span>EMAIL</span>

                <a href="mailto:hello@oakandivory.in">
                  hello@oakandivory.in
                </a>
              </div>

            </div>


            <div className="contact-page-detail">

              <div className="contact-page-detail-icon">
                <Clock3 size={14} />
              </div>

              <div>
                <span>OPENING HOURS</span>

                <strong>
                  Monday — Saturday
                </strong>

                <p>
                  09:00 AM — 07:00 PM
                  <br />
                  Sunday — Closed
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* CONTACT FORM */}
      <section
        className="contact-page-form-section"
        id="contact-form"
      >

        <div className="contact-page-form-inner">

          <div className="contact-page-form-intro">

            <span className="contact-page-label">
              SEND A MESSAGE
            </span>

            <h2>
              How can
              <br />
              <em>we help?</em>
            </h2>

            <p>
              Tell us a little about what you
              need and our team will get back
              to you shortly.
            </p>

          </div>


          <form
            className="contact-page-form"
            onSubmit={(event) => event.preventDefault()}
          >

            <div className="contact-page-field">
              <label>Your name</label>

              <input
                type="text"
                placeholder="Enter your name"
              />
            </div>


            <div className="contact-page-form-row">

              <div className="contact-page-field">
                <label>Email</label>

                <input
                  type="email"
                  placeholder="you@example.com"
                />
              </div>


              <div className="contact-page-field">
                <label>Phone</label>

                <input
                  type="tel"
                  placeholder="+91"
                />
              </div>

            </div>


            <div className="contact-page-field">

              <label>Treatment</label>

              <select defaultValue="">
                <option value="" disabled>
                  Select a treatment
                </option>

                <option value="general">
                  General Dentistry
                </option>

                <option value="cosmetic">
                  Cosmetic Dentistry
                </option>

                <option value="implants">
                  Dental Implants
                </option>

                <option value="emergency">
                  Emergency Care
                </option>
              </select>

            </div>


            <div className="contact-page-field">

              <label>Message</label>

              <textarea
                rows="4"
                placeholder="Tell us how we can help..."
              />

            </div>


            <button type="submit">

              <span>
                Send enquiry
              </span>

              <span className="contact-page-submit-icon">
                <ArrowUpRight size={14} />
              </span>

            </button>

          </form>

        </div>

      </section>


      {/* LOCATION */}
      <section className="contact-page-location">

        <div className="contact-page-location-image">

          <img
            src="https://images.pexels.com/photos/3845761/pexels-photo-3845761.jpeg?auto=compress&cs=tinysrgb&w=1800"
            alt="Oak and Ivory dental clinic"
            loading="lazy"
          />

          <div className="contact-page-location-overlay" />

          <div className="contact-page-location-pin">
            <MapPin size={16} />
          </div>

        </div>


        <div className="contact-page-location-content">

          <span className="contact-page-label">
            FIND US
          </span>

          <h2>
            See you
            <br />
            <em>in Bengaluru.</em>
          </h2>

          <p>
            Visit Oak & Ivory in Indiranagar
            for a calm, modern dental experience.
          </p>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Indiranagar+Bengaluru"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open in Maps
            <ArrowUpRight size={13} />
          </a>

        </div>

      </section>


      {/* FINAL CTA */}
      <section className="contact-page-cta">

        <div>

          <span>READY WHEN YOU ARE</span>

          <h2>
            Your next visit
            <br />
            <em>starts here.</em>
          </h2>

        </div>


        <a href="/booking">

          Book a consultation

          <span>
            <ArrowUpRight size={14} />
          </span>

        </a>

      </section>

    </main>
  );
};

export default ContactPage;