import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";

import "./CosmeticPage.css";

const treatments = [
  {
    number: "01",
    title: "Smile",
    subtitle: "Design",
    description:
      "A thoughtful approach to improving the shape, balance and character of your smile while keeping the result natural.",
    image:
      "https://images.unsplash.com/photo-1606265752439-1f18756aa2d8?auto=format&fit=crop&w=1400&q=85",
    features: [
      "Smile assessment",
      "Digital planning",
      "Natural proportions",
      "Personalized treatment",
    ],
  },
  {
    number: "02",
    title: "Teeth",
    subtitle: "Whitening",
    description:
      "Professional whitening designed to brighten your smile while keeping the result fresh, balanced and natural-looking.",
    image:
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1400&q=85",
    features: [
      "Professional whitening",
      "Shade assessment",
      "Personalized guidance",
      "Aftercare support",
    ],
  },
  {
    number: "03",
    title: "Dental",
    subtitle: "Veneers",
    description:
      "Ultra-thin restorations planned around your facial features and smile goals for a refined and natural finish.",
    image:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1400&q=85",
    features: [
      "Smile consultation",
      "Shape planning",
      "Material selection",
      "Natural finish",
    ],
  },
];

const CosmeticPage = () => {
  return (
    <main className="cosmetic-page">

      {/* =================================================
          HERO
      ================================================= */}

      <section className="cosmetic-page-hero">

        <div className="cosmetic-page-hero-image">

          <img
            src="https://images.unsplash.com/photo-1606265752439-1f18756aa2d8?auto=format&fit=crop&w=2200&q=90"
            alt="Cosmetic dentistry"
          />

          <div className="cosmetic-page-hero-overlay" />

        </div>


        <div className="cosmetic-page-hero-content">

          <motion.span
            className="cosmetic-page-kicker"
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
            Cosmetic dentistry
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
            A smile
            <br />

            <span>
              that feels
            </span>

            <br />

            like you.
          </motion.h1>

        </div>


        <div className="cosmetic-page-hero-bottom">

          <span>
            01 / Cosmetic
          </span>

          <span>
            Natural · Considered · Personal
          </span>

          <a href="#cosmetic-philosophy">
            Explore cosmetic care
            <ArrowDownRight size={13} />
          </a>

        </div>

      </section>


      {/* =================================================
          INTRO
      ================================================= */}

      <section
        className="cosmetic-page-intro"
        id="cosmetic-philosophy"
      >

        <div className="cosmetic-page-label">

          <span>
            02
          </span>

          <span>
            Our philosophy
          </span>

        </div>


        <div className="cosmetic-page-intro-grid">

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
            Cosmetic care
            <br />

            <span>
              should look natural.
            </span>
          </motion.h2>


          <motion.div
            className="cosmetic-page-intro-copy"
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
              delay: 0.15,
            }}
          >

            <p>
              We don't believe a beautiful smile
              should look designed. Our cosmetic
              treatments are planned around your
              face, personality and natural features.
            </p>

            <p>
              The goal is simple: a smile that feels
              balanced, confident and completely yours.
            </p>

            <div className="cosmetic-page-note">

              <Sparkles size={13} />

              <span>
                Subtle results · Thoughtful planning
              </span>

            </div>

          </motion.div>

        </div>

      </section>


      {/* =================================================
          FEATURE
      ================================================= */}

      <section className="cosmetic-page-feature">

        <div className="cosmetic-page-feature-image">

          <img
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=2000&q=90"
            alt="Modern cosmetic dental clinic"
          />

          <div className="cosmetic-page-feature-overlay" />

        </div>


        <div className="cosmetic-page-feature-content">

          <span>
            The Oak & Ivory approach
          </span>

          <h2>
            Refined,
            <br />

            <em>
              never overdone.
            </em>
          </h2>

          <p>
            Every cosmetic treatment begins with
            understanding what you want to change
            and what you want to keep.
          </p>

        </div>

      </section>


      {/* =================================================
          TREATMENTS
      ================================================= */}

      <section className="cosmetic-page-treatments">

        <div className="cosmetic-page-label">

          <span>
            03
          </span>

          <span>
            Treatments
          </span>

        </div>


        <div className="cosmetic-page-treatment-list">

          {treatments.map((treatment, index) => (

            <motion.article
              className="cosmetic-page-treatment"
              key={treatment.number}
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
                amount: 0.12,
              }}
              transition={{
                duration: 0.7,
                delay: index * 0.08,
              }}
            >

              <div className="cosmetic-page-treatment-image">

                <img
                  src={treatment.image}
                  alt={`${treatment.title} ${treatment.subtitle}`}
                />

                <span>
                  {treatment.number}
                </span>

              </div>


              <div className="cosmetic-page-treatment-content">

                <div className="cosmetic-page-treatment-heading">

                  <div>

                    <h3>
                      {treatment.title}
                    </h3>

                    <h4>
                      {treatment.subtitle}
                    </h4>

                  </div>

                  <span>
                    {treatment.number}
                  </span>

                </div>


                <p>
                  {treatment.description}
                </p>


                <div className="cosmetic-page-features">

                  {treatment.features.map((feature) => (

                    <div key={feature}>

                      <Check size={12} />

                      <span>
                        {feature}
                      </span>

                    </div>

                  ))}

                </div>


                <a
                  href="/booking"
                  className="cosmetic-page-treatment-link"
                >

                  <span>
                    Discuss your smile
                  </span>

                  <span>
                    <ArrowUpRight size={13} />
                  </span>

                </a>

              </div>

            </motion.article>

          ))}

        </div>

      </section>


      {/* =================================================
          PROCESS
      ================================================= */}

      <section className="cosmetic-page-process">

        <div className="cosmetic-page-label">

          <span>
            04
          </span>

          <span>
            Your journey
          </span>

        </div>


        <div className="cosmetic-page-process-grid">

          <motion.div
            className="cosmetic-page-process-title"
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
            }}
          >

            <h2>
              Thoughtful
              <br />

              <span>
                from start
              </span>

              <br />

              to finish.
            </h2>

          </motion.div>


          <div className="cosmetic-page-steps">

            <div className="cosmetic-page-step">

              <span>
                01
              </span>

              <div>

                <h3>
                  Discover
                </h3>

                <p>
                  We talk about your smile,
                  concerns and what you would
                  like to improve.
                </p>

              </div>

            </div>


            <div className="cosmetic-page-step">

              <span>
                02
              </span>

              <div>

                <h3>
                  Plan
                </h3>

                <p>
                  Your treatment is carefully
                  planned around your features
                  and goals.
                </p>

              </div>

            </div>


            <div className="cosmetic-page-step">

              <span>
                03
              </span>

              <div>

                <h3>
                  Refine
                </h3>

                <p>
                  We focus on the small details
                  that make the final result feel
                  natural.
                </p>

              </div>

            </div>


            <div className="cosmetic-page-step">

              <span>
                04
              </span>

              <div>

                <h3>
                  Care
                </h3>

                <p>
                  We remain with you through
                  aftercare and your long-term
                  smile journey.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =================================================
          CTA
      ================================================= */}

      <section className="cosmetic-page-cta">

        <span>
          Ready to explore your smile?
        </span>

        <h2>
          Let's create
          <br />

          <span>
            something natural.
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

export default CosmeticPage;