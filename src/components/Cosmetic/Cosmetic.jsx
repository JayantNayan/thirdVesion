import {
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";

import "./Cosmetic.css";

const treatments = [
  {
    number: "01",
    title: "Smile Design",
    text: "A personalised plan created around your facial features, proportions and natural smile.",
  },
  {
    number: "02",
    title: "Teeth Whitening",
    text: "Professional whitening designed to brighten your smile while keeping the result natural.",
  },
  {
    number: "03",
    title: "Dental Veneers",
    text: "Fine, carefully planned veneers for subtle changes in shape, balance and appearance.",
  },
];

const Cosmetic = () => {
  return (
    <section className="cosmetic" id="cosmetic">

      {/* =========================================
          TOP BAR
      ========================================= */}

      <div className="cosmetic-top">

        <div className="cosmetic-top-left">
          <span>09</span>

          <span>
            Cosmetic dentistry
          </span>
        </div>

        <span className="cosmetic-top-right">
          Your smile, considered
        </span>

      </div>


      {/* =========================================
          HERO CONTENT
      ========================================= */}

      <div className="cosmetic-heading">

        <motion.div
          className="cosmetic-title-wrap"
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

          <span className="cosmetic-eyebrow">
            Smile aesthetics
          </span>

          <h2>
            A smile
            <br />

            <span>
              that feels
            </span>

            <br />

            <span>
              like you.
            </span>
          </h2>

        </motion.div>


        <motion.div
          className="cosmetic-heading-copy"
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

          <Sparkles size={14} />

          <p>
            Cosmetic dentistry should enhance
            what is already yours — never make
            you feel like someone else.
          </p>

        </motion.div>

      </div>


      {/* =========================================
          FEATURE IMAGE
      ========================================= */}

      <div className="cosmetic-feature">

        <motion.div
          className="cosmetic-image"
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
            src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1800&q=90"
            alt="Cosmetic dental care"
          />

          <div className="cosmetic-image-overlay" />

          <div className="cosmetic-image-label">

            <span>
              Cosmetic / 09
            </span>

            <strong>
              Subtle.
              <br />
              Natural.
              <br />
              Personal.
            </strong>

          </div>

          <div className="cosmetic-image-circle">
            <ArrowUpRight size={17} />
          </div>

        </motion.div>


        {/* =====================================
            SIDE CONTENT
        ===================================== */}

        <div className="cosmetic-side">

          <div className="cosmetic-side-intro">

            <span>
              The philosophy
            </span>

            <p>
              We focus on small, considered
              improvements that complement
              your natural features.
            </p>

          </div>


          <div className="cosmetic-list">

            {treatments.map((item, index) => (

              <motion.a
                href="#booking"
                className="cosmetic-treatment"
                key={item.number}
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
                  delay: index * 0.1,
                }}
              >

                <span className="cosmetic-treatment-number">
                  {item.number}
                </span>

                <div>

                  <h3>
                    {item.title}
                  </h3>

                  <p>
                    {item.text}
                  </p>

                </div>

                <ArrowUpRight
                  size={14}
                  className="cosmetic-treatment-arrow"
                />

              </motion.a>

            ))}

          </div>

        </div>

      </div>


      {/* =========================================
          BOTTOM STATEMENT
      ========================================= */}

      <div className="cosmetic-statement">

        <span>
          01
        </span>

        <p>
          The best cosmetic dentistry is the kind
          people notice without knowing why.
        </p>

        <a href="#booking">
          Discuss your smile
          <ArrowUpRight size={12} />
        </a>

      </div>


      {/* =========================================
          BOTTOM BAR
      ========================================= */}

      <div className="cosmetic-bottom">

        <span>
          Cosmetic dentistry
        </span>

        <div />

        <span>
          Smile design · Whitening · Veneers
        </span>

        <a href="#booking">
          Book consultation
          <ArrowUpRight size={12} />
        </a>

      </div>

    </section>
  );
};

export default Cosmetic;