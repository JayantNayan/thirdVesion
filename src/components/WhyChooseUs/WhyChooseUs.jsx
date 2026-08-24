import {
  ArrowUpRight,
  Check,
} from "lucide-react";
import { motion } from "framer-motion";

import "./WhyChooseUs.css";

const features = [
  {
    number: "01",
    title: "Patient First",
    text: "Every decision starts with your comfort, concerns and individual needs.",
  },
  {
    number: "02",
    title: "Modern Technology",
    text: "Advanced tools help us diagnose accurately and plan treatment with confidence.",
  },
  {
    number: "03",
    title: "Experienced Care",
    text: "Skilled clinicians combine expertise with a calm and considered approach.",
  },
  {
    number: "04",
    title: "Complete Comfort",
    text: "A relaxed environment designed to make every visit feel easier.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="why" id="why-us">

      {/* =========================================
          TOP BAR
      ========================================= */}
      <div className="why-top">
        <div className="why-top-left">
          <span>04</span>
          <span>Why Oak & Ivory</span>
        </div>

        <span className="why-top-right">
          Thoughtful by design
        </span>
      </div>


      {/* =========================================
          HEADING
      ========================================= */}
      <div className="why-heading">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{
            once: true,
            amount: 0.25,
          }}
          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <span className="why-heading-label">
            THE OAK & IVORY DIFFERENCE
          </span>

          <h2>
            Dentistry
            <br />
            <span>without</span>
            <br />
            <span>compromise.</span>
          </h2>
        </motion.div>


        <motion.div
          className="why-copy"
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
            amount: 0.3,
          }}
          transition={{
            duration: 0.7,
            delay: 0.15,
          }}
        >
          <span className="why-copy-number">
            04
          </span>

          <p>
            Great dental care should feel precise,
            personal and reassuring — from the
            first conversation to the final result.
          </p>
        </motion.div>

      </div>


      {/* =========================================
          VISUAL
      ========================================= */}
      <div className="why-visual">

        <motion.div
          className="why-image"
          initial={{
            opacity: 0,
            scale: 0.96,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 1.1,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1800&q=90"
            alt="Modern patient-first dental care"
          />

          <div className="why-image-overlay" />

          <div className="why-image-top">
            <span>04 / 04</span>
            <span>OUR APPROACH</span>
          </div>

          <div className="why-image-label">
            <span>PRECISION · COMFORT · TRUST</span>

            <strong>
              Care that
              <br />
              feels different.
            </strong>
          </div>
        </motion.div>


        <motion.div
          className="why-side-note"
          initial={{
            opacity: 0,
            x: 30,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.7,
            delay: 0.2,
          }}
        >
          <span>OUR APPROACH</span>

          <p>
            No rushed appointments.
            No confusing jargon.
            No unnecessary pressure.
          </p>

          <small>
            Just honest, personalised
            dental care.
          </small>
        </motion.div>

      </div>


      {/* =========================================
          FEATURES
      ========================================= */}
      <div className="why-features">

        {features.map((feature, index) => (
          <motion.article
            className="why-feature"
            key={feature.number}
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
              amount: 0.15,
            }}
            transition={{
              duration: 0.65,
              delay: index * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="why-feature-top">
              <span>{feature.number}</span>

              <div className="why-check">
                <Check size={11} />
              </div>
            </div>

            <h3>
              {feature.title}
            </h3>

            <p>
              {feature.text}
            </p>
          </motion.article>
        ))}

      </div>


      {/* =========================================
          BOTTOM CTA
      ========================================= */}
      <div className="why-bottom">

        <span>
          Patient-first dentistry
        </span>

        <div />

        <span>
          Precision · Comfort · Trust
        </span>

        <a href="#booking">
          Start your visit
          <ArrowUpRight size={12} />
        </a>

      </div>

    </section>
  );
};

export default WhyChooseUs;