import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Heart,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";

import "./ExperiencePage.css";

const steps = [
  {
    number: "01",
    title: "Arrive",
    text: "A calm, welcoming environment designed to make your first few moments feel easy.",
  },
  {
    number: "02",
    title: "Talk",
    text: "We listen to your concerns, understand your goals and answer your questions clearly.",
  },
  {
    number: "03",
    title: "Understand",
    text: "Your dentist explains the findings and treatment options without unnecessary complexity.",
  },
  {
    number: "04",
    title: "Feel cared for",
    text: "From treatment to follow-up, your comfort remains part of every decision.",
  },
];

const ExperiencePage = () => {
  return (
    <main className="experience-page">

      {/* HERO */}

      <section className="experience-page-hero">

        <div className="experience-page-hero-image">
          <img
            src="https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?auto=format&fit=crop&w=2200&q=90"
            alt="Comfortable dental consultation"
          />

          <div className="experience-page-hero-overlay" />
        </div>

        <div className="experience-page-hero-content">

          <motion.span
            className="experience-page-kicker"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            The patient experience
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 45 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            Dentistry
            <br />

            <span>
              should feel
            </span>

            <br />

            different.
          </motion.h1>

        </div>

        <div className="experience-page-hero-bottom">

          <span>
            01 / Experience
          </span>

          <span>
            Calm · Clear · Personal
          </span>

          <a href="#journey">
            Explore your journey
            <ArrowDownRight size={13} />
          </a>

        </div>

      </section>


      {/* INTRO */}

      <section className="experience-page-intro">

        <div className="experience-page-label">
          <span>02</span>
          <span>Our promise</span>
        </div>

        <div className="experience-page-intro-grid">

          <motion.h2
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8 }}
          >
            Every detail
            <br />

            <span>
              matters.
            </span>
          </motion.h2>

          <div className="experience-page-intro-copy">

            <p>
              Visiting the dentist doesn't have to
              feel stressful or rushed.
            </p>

            <p>
              We have designed Oak & Ivory around
              the little things that help patients
              feel comfortable, informed and cared
              for throughout their visit.
            </p>

            <div className="experience-page-note">
              <Heart size={13} />
              <span>
                Care beyond the chair
              </span>
            </div>

          </div>

        </div>

      </section>


      {/* JOURNEY */}

      <section
        className="experience-page-journey"
        id="journey"
      >

        <div className="experience-page-label">

          <span>03</span>
          <span>Your journey</span>

        </div>

        <div className="experience-page-journey-grid">

          <div className="experience-page-journey-title">

            <h2>
              From hello
              <br />

              <span>
                to smile.
              </span>
            </h2>

            <p>
              A simple, thoughtful process that
              keeps you informed at every step.
            </p>

          </div>

          <div className="experience-page-steps">

            {steps.map((step, index) => (

              <motion.div
                className="experience-page-step"
                key={step.number}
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
                  amount: 0.2,
                }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
              >

                <span className="experience-page-step-number">
                  {step.number}
                </span>

                <div>

                  <h3>
                    {step.title}
                  </h3>

                  <p>
                    {step.text}
                  </p>

                </div>

              </motion.div>

            ))}

          </div>

        </div>

      </section>


      {/* IMAGE STORY */}

      <section className="experience-page-story">

        <div className="experience-page-story-image">

          <img
            src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=2000&q=90"
            alt="Modern dental care"
          />

          <div className="experience-page-story-overlay" />

        </div>

        <div className="experience-page-story-content">

          <span>
            A calmer way to visit the dentist
          </span>

          <h2>
            Clear care.
            <br />

            <em>
              No pressure.
            </em>
          </h2>

          <p>
            We explain your options, answer your
            questions and give you the space to
            make decisions with confidence.
          </p>

        </div>

      </section>


      {/* VALUES */}

      <section className="experience-page-values">

        <div className="experience-page-label">

          <span>04</span>
          <span>What you can expect</span>

        </div>

        <div className="experience-page-values-grid">

          <div>

            <Sparkles size={15} />

            <h3>
              Thoughtful
            </h3>

            <p>
              Treatment planned around your
              individual needs.
            </p>

          </div>

          <div>

            <Check size={15} />

            <h3>
              Transparent
            </h3>

            <p>
              Clear explanations without
              confusing clinical language.
            </p>

          </div>

          <div>

            <Heart size={15} />

            <h3>
              Comfortable
            </h3>

            <p>
              A calm environment where your
              comfort always matters.
            </p>

          </div>

          <div>

            <Sparkles size={15} />

            <h3>
              Connected
            </h3>

            <p>
              Support that continues beyond
              your appointment.
            </p>

          </div>

        </div>

      </section>


      {/* CTA */}

      <section className="experience-page-cta">

        <span>
          Your next visit can feel different.
        </span>

        <h2>
          Come in
          <br />

          <span>
            and experience it.
          </span>
        </h2>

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

export default ExperiencePage;