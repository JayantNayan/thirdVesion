import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

import "./Intro.css";

const values = [
  {
    number: "01",
    title: "No rushed appointments.",
    text: "Time to listen, understand and care for every patient.",
  },
  {
    number: "02",
    title: "Clear communication.",
    text: "Straightforward explanations so you always know what comes next.",
  },
  {
    number: "03",
    title: "Honest recommendations.",
    text: "Treatment decisions built around your needs, comfort and budget.",
  },
];

const Intro = () => {
  return (
    <section className="intro" id="about">

      {/* TOP */}
      <div className="intro-top">
        <div className="intro-index">
          <span>02</span>
          <span>THE OAK & IVORY APPROACH</span>
        </div>

        <span className="intro-location">
          BENGALURU · INDIA
        </span>
      </div>


      {/* MAIN STATEMENT */}
      <motion.div
        className="intro-heading"
        initial={{ opacity: 0, y: 35 }}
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
        <span className="intro-label">
          OUR APPROACH
        </span>

        <h2>
          Dentistry should
          <br />
          <em>feel different.</em>
        </h2>
      </motion.div>


      {/* IMAGE + COPY */}
      <div className="intro-feature">

        <motion.div
          className="intro-image"
          initial={{
            opacity: 0,
            y: 45,
            scale: 0.97,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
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
            alt="Modern dental care"
          />

          <div className="intro-image-overlay" />

          <div className="intro-image-caption">
            <span>OAK & IVORY</span>
            <span>CARE WITH INTENTION</span>
          </div>
        </motion.div>


        <motion.div
          className="intro-copy"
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
            amount: 0.25,
          }}
          transition={{
            duration: 0.8,
            delay: 0.15,
          }}
        >

          <span className="intro-copy-number">
            01
          </span>

          <div className="intro-copy-content">

            <p className="intro-lead">
              Good dentistry isn't only about
              treating teeth. It's about
              understanding the person
              sitting in the chair.
            </p>

            <p className="intro-description">
              We take the time to listen, explain
              your options clearly and create a
              treatment plan that feels right for you.
            </p>

            <a
              href="#doctors"
              className="intro-link"
            >
              Meet our dentists

              <span>
                <ArrowUpRight size={14} />
              </span>
            </a>

          </div>

        </motion.div>

      </div>


      {/* VALUES */}
      <div className="intro-values">

        {values.map((value, index) => (
          <motion.div
            className="intro-value"
            key={value.number}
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
              amount: 0.25,
            }}
            transition={{
              duration: 0.65,
              delay: index * 0.1,
            }}
          >

            <span className="intro-value-number">
              {value.number}
            </span>

            <div>
              <h3>
                {value.title}
              </h3>

              <p>
                {value.text}
              </p>
            </div>

          </motion.div>
        ))}

      </div>


      {/* BOTTOM STATEMENT */}
      <motion.div
        className="intro-statement"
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
          duration: 0.8,
        }}
      >
        <span>
          A CALMER EXPERIENCE
        </span>

        <p>
          Clear decisions.
          <br />
          <em>Thoughtful care.</em>
        </p>
      </motion.div>

    </section>
  );
};

export default Intro;