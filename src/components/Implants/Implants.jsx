import {
  ArrowUpRight,
  Check,
} from "lucide-react";
import { motion } from "framer-motion";

import "./Implants.css";

const steps = [
  {
    number: "01",
    title: "Consultation",
    text: "We understand your concerns, examine your oral health and discuss the right treatment plan.",
  },
  {
    number: "02",
    title: "Planning",
    text: "Digital diagnostics and careful planning help us create a precise implant strategy.",
  },
  {
    number: "03",
    title: "Treatment",
    text: "Your procedure is carried out with a focus on precision, comfort and predictable results.",
  },
  {
    number: "04",
    title: "Aftercare",
    text: "We stay with you through recovery and guide you towards confident long-term care.",
  },
];

const Implants = () => {
  return (
    <section className="implants" id="implants">

      {/* =========================================
          TOP BAR
      ========================================= */}

      <div className="implants-top">

        <div className="implants-top-left">
          <span>10</span>

          <span>
            Dental implants
          </span>
        </div>

        <span className="implants-top-right">
          Precision from start to finish
        </span>

      </div>


      {/* =========================================
          HEADING
      ========================================= */}

      <div className="implants-heading">

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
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
            duration: 0.85,
            ease: [0.22, 1, 0.36, 1],
          }}
        >

          <span className="implants-eyebrow">
            Advanced restoration
          </span>

          <h2>
            Restore
            <br />

            <span>
              what matters.
            </span>
          </h2>

        </motion.div>


        <motion.div
          className="implants-heading-copy"
          initial={{
            opacity: 0,
            y: 20,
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

          <span className="implants-heading-line" />

          <p>
            Modern implant dentistry designed
            to restore comfort, function and
            confidence with a considered plan.
          </p>

        </motion.div>

      </div>


      {/* =========================================
          MAIN VISUAL
      ========================================= */}

      <div className="implants-main">

        {/* IMAGE */}

        <motion.div
          className="implants-image"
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
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
          }}
        >

          <img
            src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1800&q=90"
            alt="Dental implant treatment"
          />

          <div className="implants-image-overlay" />

          <div className="implants-image-caption">

            <span>
              Implants / 10
            </span>

            <strong>
              Built for
              <br />
              everyday life.
            </strong>

          </div>

          <div className="implants-image-mark">
            <Check size={15} />
          </div>

        </motion.div>


        {/* CONTENT */}

        <div className="implants-content">

          <div className="implants-content-intro">

            <span>
              Why implants?
            </span>

            <p>
              A missing tooth can affect more
              than your smile. Implant treatment
              can help restore natural function
              and confidence.
            </p>

          </div>


          {/* PROCESS */}

          <div className="implants-steps">

            {steps.map((step, index) => (

              <motion.div
                className="implant-step"
                key={step.number}
                initial={{
                  opacity: 0,
                  x: 20,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
              >

                <span className="implant-step-number">
                  {step.number}
                </span>

                <div className="implant-step-content">

                  <h3>
                    {step.title}
                  </h3>

                  <p>
                    {step.text}
                  </p>

                </div>

                <span className="implant-step-line" />

              </motion.div>

            ))}

          </div>

        </div>

      </div>


      {/* =========================================
          STATEMENT
      ========================================= */}

      <div className="implants-statement">

        <span>
          10 / 10
        </span>

        <p>
          A carefully planned implant should feel
          like a natural part of your life — not a
          reminder of what was missing.
        </p>

        <a href="#booking">
          Explore implant treatment
          <ArrowUpRight size={12} />
        </a>

      </div>


      {/* =========================================
          BOTTOM BAR
      ========================================= */}

      <div className="implants-bottom">

        <span>
          Implant dentistry
        </span>

        <div />

        <span>
          Plan · Precision · Aftercare
        </span>

        <a href="#booking">
          Book consultation
          <ArrowUpRight size={12} />
        </a>

      </div>

    </section>
  );
};

export default Implants;