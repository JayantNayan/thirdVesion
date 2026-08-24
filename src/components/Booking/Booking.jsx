import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  Mail,
  Phone,
  UserRound,
} from "lucide-react";
import { motion } from "framer-motion";

import "./Booking.css";

const timeSlots = [
  "09:00 AM",
  "10:30 AM",
  "12:00 PM",
  "02:30 PM",
  "04:00 PM",
  "05:30 PM",
];

const Booking = () => {
  return (
    <main className="booking-page">

      {/* =================================================
          HERO
      ================================================= */}

      <section className="booking-hero">

        <div className="booking-hero-image">

          <img
            src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=2200&q=90"
            alt="Modern dental care"
          />

          <div className="booking-hero-overlay" />

        </div>


        <div className="booking-hero-content">

          <motion.span
            className="booking-hero-kicker"
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
            }}
          >
            Book a visit
          </motion.span>


          <motion.h1
            initial={{
              opacity: 0,
              y: 45,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.9,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            Let's make
            <br />

            <span>
              time for
            </span>

            <br />

            your smile.
          </motion.h1>

        </div>


        <div className="booking-hero-bottom">

          <span>
            01 / Appointment
          </span>

          <span>
            Bengaluru · India
          </span>

          <a href="#appointment-form">
            Start booking
            <ArrowDownRight size={13} />
          </a>

        </div>

      </section>


      {/* =================================================
          INTRO
      ================================================= */}

      <section className="booking-intro">

        <div className="booking-section-label">

          <span>
            02
          </span>

          <span>
            A simple first step
          </span>

        </div>


        <div className="booking-intro-grid">

          <motion.h2
            initial={{
              opacity: 0,
              y: 35,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.25,
            }}
            transition={{
              duration: 0.8,
            }}
          >
            Your visit
            <br />

            <span>
              starts here.
            </span>
          </motion.h2>


          <motion.div
            className="booking-intro-copy"
            initial={{
              opacity: 0,
              y: 25,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.25,
            }}
            transition={{
              duration: 0.7,
              delay: 0.12,
            }}
          >

            <p className="booking-intro-lead">
              Choose a convenient time and tell us
              a little about yourself. We'll take
              care of the rest.
            </p>

            <p>
              Whether this is your first visit, a
              routine check-up or something you've
              been putting off, our team is here
              to make the process comfortable.
            </p>

            <div className="booking-intro-note">

              <CalendarDays size={14} />

              <span>
                Appointments available
                Monday — Saturday
              </span>

            </div>

          </motion.div>

        </div>

      </section>


      {/* =================================================
          BOOKING FORM
      ================================================= */}

      <section
        className="booking-form-section"
        id="appointment-form"
      >

        <div className="booking-section-label booking-dark-label">

          <span>
            03
          </span>

          <span>
            Request an appointment
          </span>

        </div>


        <div className="booking-form-layout">

          {/* LEFT SIDE */}

          <div className="booking-form-side">

            <span className="booking-side-kicker">
              YOUR FIRST VISIT
            </span>

            <h2>
              Tell us
              <br />

              <em>about you.</em>
            </h2>

            <p>
              A few simple details help our team
              prepare for your visit and make your
              first conversation easier.
            </p>


            <div className="booking-side-details">

              <div>

                <Clock3 size={14} />

                <span>
                  Around 45 minutes
                </span>

              </div>

              <div>

                <Check size={14} />

                <span>
                  Personalised consultation
                </span>

              </div>

              <div>

                <Phone size={14} />

                <span>
                  +91 98765 43210
                </span>

              </div>

            </div>

          </div>


          {/* FORM */}

          <motion.form
            className="booking-form"
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: 0.8,
            }}
            onSubmit={(e) => e.preventDefault()}
          >

            <div className="booking-form-top">

              <div>

                <span>
                  Step 01
                </span>

                <h3>
                  Your details
                </h3>

              </div>

              <span>
                01 / 02
              </span>

            </div>


            {/* NAME */}

            <label className="booking-field">

              <span>
                Your name
              </span>

              <div>

                <UserRound size={14} />

                <input
                  type="text"
                  placeholder="Enter your full name"
                />

              </div>

            </label>


            {/* EMAIL + PHONE */}

            <div className="booking-field-row">

              <label className="booking-field">

                <span>
                  Email
                </span>

                <div>

                  <Mail size={14} />

                  <input
                    type="email"
                    placeholder="you@example.com"
                  />

                </div>

              </label>


              <label className="booking-field">

                <span>
                  Phone
                </span>

                <div>

                  <Phone size={14} />

                  <input
                    type="tel"
                    placeholder="+91 00000 00000"
                  />

                </div>

              </label>

            </div>


            {/* TREATMENT */}

            <label className="booking-field">

              <span>
                What can we help with?
              </span>

              <div className="booking-select">

                <select defaultValue="general">

                  <option value="general">
                    General consultation
                  </option>

                  <option value="cosmetic">
                    Cosmetic dentistry
                  </option>

                  <option value="implants">
                    Dental implants
                  </option>

                  <option value="emergency">
                    Emergency care
                  </option>

                </select>

                <ArrowUpRight size={13} />

              </div>

            </label>


            {/* DATE */}

            <label className="booking-field">

              <span>
                Preferred date
              </span>

              <div>

                <CalendarDays size={14} />

                <input
                  type="date"
                />

              </div>

            </label>


            {/* TIME */}

            <div className="booking-field">

              <span>
                Preferred time
              </span>

              <div className="booking-time-grid">

                {timeSlots.map((time) => (

                  <button
                    type="button"
                    key={time}
                    className={
                      time === "10:30 AM"
                        ? "active"
                        : ""
                    }
                  >
                    {time}
                  </button>

                ))}

              </div>

            </div>


            {/* SUBMIT */}

            <button
              type="submit"
              className="booking-submit"
            >

              <span>
                Request appointment
              </span>

              <span>
                <ArrowUpRight size={14} />
              </span>

            </button>


            <p className="booking-form-note">
              By submitting this form, you agree
              to be contacted by our clinic team
              regarding your appointment.
            </p>

          </motion.form>

        </div>

      </section>


      {/* =================================================
          WHAT TO EXPECT
      ================================================= */}

      <section className="booking-expect">

        <div className="booking-section-label">

          <span>
            04
          </span>

          <span>
            What to expect
          </span>

        </div>


        <div className="booking-expect-heading">

          <h2>
            From first hello
            <br />

            <em>to your appointment.</em>
          </h2>

          <p>
            We keep your first visit simple,
            comfortable and focused on what
            you need.
          </p>

        </div>


        <div className="booking-expect-grid">

          <article>

            <span>
              01
            </span>

            <h3>
              Personal consultation
            </h3>

            <p>
              We listen first, understand your
              concerns and discuss what matters
              to you.
            </p>

          </article>


          <article>

            <span>
              02
            </span>

            <h3>
              Clear next steps
            </h3>

            <p>
              You'll understand your options
              before making any treatment
              decisions.
            </p>

          </article>


          <article>

            <span>
              03
            </span>

            <h3>
              Comfortable care
            </h3>

            <p>
              A calm environment and thoughtful
              attention throughout your visit.
            </p>

          </article>

        </div>

      </section>


      {/* =================================================
          FINAL CTA
      ================================================= */}

      <section className="booking-final">

        <div className="booking-final-image">

          <img
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=2200&q=90"
            alt="Oak and Ivory dental studio"
          />

          <div className="booking-final-overlay" />

        </div>


        <div className="booking-final-content">

          <span>
            READY WHEN YOU ARE
          </span>

          <h2>
            Your first visit
            <br />

            <em>starts here.</em>
          </h2>

          <a href="#appointment-form">
            Book your visit

            <span>
              <ArrowUpRight size={14} />
            </span>
          </a>

        </div>

      </section>


      {/* =================================================
          BOTTOM
      ================================================= */}

      <div className="booking-bottom">

        <span>
          Appointment / 13
        </span>

        <div />

        <span>
          Simple · Personal · Comfortable
        </span>

        <a href="#contact">
          Need help?
          <ArrowUpRight size={12} />
        </a>

      </div>

    </main>
  );
};

export default Booking;