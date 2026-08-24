import { ArrowUpRight, Quote } from "lucide-react";
import { motion } from "framer-motion";

import "./PatientExperience.css";

const experiences = [
  {
    number: "01",
    title: "Before",
    text: "A clear consultation where we listen, understand and explain your options.",
  },
  {
    number: "02",
    title: "During",
    text: "Thoughtful treatment in a calm environment with your comfort always in mind.",
  },
  {
    number: "03",
    title: "After",
    text: "Ongoing guidance and follow-up so you always know what comes next.",
  },
];

const PatientExperience = () => {
  return (
    <section
      className="patient-experience"
      id="experience"
    >

      {/* =========================================
          TOP BAR
      ========================================= */}

      <div className="patient-top">

        <div className="patient-top-left">
          <span>07</span>

          <span>
            Patient experience
          </span>
        </div>

        <span className="patient-top-right">
          From first hello to long-term care
        </span>

      </div>


      {/* =========================================
          MAIN HEADING
      ========================================= */}

      <div className="patient-heading">

        <motion.h2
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
          Your visit.
          <br />

          <span>
            Thoughtfully
          </span>

          <br />

          <span>
            considered.
          </span>
        </motion.h2>


        <motion.div
          className="patient-heading-copy"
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

          <span className="patient-heading-line" />

          <p>
            Every part of your experience is
            designed to feel simple, calm and
            reassuring.
          </p>

        </motion.div>

      </div>


      {/* =========================================
          FEATURED EXPERIENCE
      ========================================= */}

      <div className="patient-feature">

        <motion.div
          className="patient-feature-image"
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
            src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1800&q=90"
            alt="Comfortable dental consultation"
          />

          <div className="patient-feature-overlay" />

          <div className="patient-feature-caption">

            <span>
              Experience / 07
            </span>

            <strong>
              Care that
              <br />
              feels different.
            </strong>

          </div>

        </motion.div>


        <div className="patient-feature-copy">

          <Quote
            className="patient-quote-icon"
            size={20}
          />

          <p className="patient-quote">
            “The whole experience felt
            incredibly calm. I knew exactly
            what was happening at every step.”
          </p>

          <div className="patient-quote-author">

            <span>
              Patient experience
            </span>

            <strong>
              Oak & Ivory
            </strong>

          </div>

        </div>

      </div>


      {/* =========================================
          JOURNEY
      ========================================= */}

      <div className="patient-journey">

        {experiences.map((item, index) => (

          <motion.article
            className="patient-step"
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
              amount: 0.15,
            }}
            transition={{
              duration: 0.6,
              delay: index * 0.1,
            }}
          >

            <div className="patient-step-top">

              <span>
                {item.number}
              </span>

              <span className="patient-step-dot" />

            </div>

            <h3>
              {item.title}
            </h3>

            <p>
              {item.text}
            </p>

          </motion.article>

        ))}

      </div>


      {/* =========================================
          BOTTOM
      ========================================= */}

      <div className="patient-bottom">

        <span>
          Designed around you
        </span>

        <div />

        <span>
          Listen · Explain · Care
        </span>

        <a href="#booking">
          Plan your visit
          <ArrowUpRight size={12} />
        </a>

      </div>

    </section>
  );
};

export default PatientExperience;