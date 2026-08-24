import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  HeartHandshake,
  ScanLine,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";

import "./AboutPage.css";

const values = [
  {
    number: "01",
    title: "Patient first",
    text: "Every treatment begins by understanding your concerns, comfort and individual goals.",
    icon: HeartHandshake,
  },
  {
    number: "02",
    title: "Clear decisions",
    text: "We explain your options simply, so you can make informed decisions without pressure.",
    icon: Check,
  },
  {
    number: "03",
    title: "Modern precision",
    text: "Thoughtful technology helps us diagnose carefully and plan treatment with confidence.",
    icon: ScanLine,
  },
];

const AboutPage = () => {
  return (
    <main className="about-page">

      {/* =================================================
          HERO
      ================================================= */}

      <section className="about-page-hero">

        <div className="about-page-hero-image">

          <img
            src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=2200&q=90"
            alt="Modern Oak and Ivory dental studio"
          />

          <div className="about-page-hero-overlay" />

        </div>


        <div className="about-page-hero-content">

          <motion.span
            className="about-page-kicker"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            About Oak & Ivory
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
              with
            </span>

            <br />

            intention.
          </motion.h1>

        </div>


        <div className="about-page-hero-bottom">

          <span>
            01 / About
          </span>

          <span>
            Bengaluru · India
          </span>

          <a href="#story">
            Discover our story
            <ArrowDownRight size={13} />
          </a>

        </div>

      </section>


      {/* =================================================
          STORY
      ================================================= */}

      


      {/* =================================================
          PHILOSOPHY IMAGE
      ================================================= */}



      {/* =================================================
          VALUES / CARDS
      ================================================= */}

      <section className="about-page-values">

       


        <div className="about-page-values-heading">

          <h2>
            Every detail
            <br />

            <em>
              has a purpose.
            </em>
          </h2>

          <p>
            From your first conversation with our
            team to the care that follows, we focus
            on the details that make a meaningful
            difference to your experience.
          </p>

        </div>


        <div className="about-page-values-grid">

          {values.map((item, index) => {

            const Icon = item.icon;

            return (
              <motion.article
                className="about-value-card"
                key={item.number}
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
                  duration: 0.65,
                  delay: index * 0.08,
                }}
              >

                <div className="about-value-card-top">

                  <span>
                    {item.number}
                  </span>

                  <Icon size={17} />

                </div>


                <div className="about-value-card-body">

                  <h3>
                    {item.title}
                  </h3>

                  <p>
                    {item.text}
                  </p>

                </div>


                <div className="about-value-card-arrow">
                  <ArrowUpRight size={15} />
                </div>

              </motion.article>
            );

          })}

        </div>

      </section>


      {/* =================================================
          MODERN DENTISTRY
      ================================================= */}



      {/* =================================================
          FINAL CTA
      ================================================= */}

      <section className="about-page-cta">

        <div className="about-page-cta-bg">

          <img
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=2200&q=90"
            alt="Oak and Ivory dental studio"
          />

          <div />

        </div>


        <div className="about-page-cta-content">

          <span>
            READY WHEN YOU ARE
          </span>

          <h2>
            Let's start
            <br />

            <em>
              with a conversation.
            </em>
          </h2>

          <a href="/booking">
            Book a consultation

            <span>
              <ArrowUpRight size={14} />
            </span>
          </a>

        </div>

      </section>

    </main>
  );
};

export default AboutPage;