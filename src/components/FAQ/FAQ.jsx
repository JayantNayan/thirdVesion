import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import "./FAQ.css";

const faqs = [
  {
    number: "01",
    question: "What should I expect during my first visit?",
    answer:
      "Your first visit begins with a relaxed conversation about your concerns and goals. We then assess your oral health, explain our findings clearly and discuss the treatment options that make sense for you.",
  },
  {
    number: "02",
    question: "Do you accept new patients?",
    answer:
      "Yes. We welcome new patients and are happy to arrange an initial consultation based on your needs and preferred schedule.",
  },
  {
    number: "03",
    question: "How long does a consultation take?",
    answer:
      "A first consultation usually takes around 45 minutes, giving enough time to understand your concerns, complete an assessment and discuss the next steps.",
  },
  {
    number: "04",
    question: "Do you offer cosmetic dentistry?",
    answer:
      "Yes. Our cosmetic treatments include smile design, professional whitening and carefully planned veneers, with an emphasis on natural-looking results.",
  },
  {
    number: "05",
    question: "Do you provide dental implants?",
    answer:
      "Yes. We provide implant consultations, treatment planning, implant placement and follow-up care as part of a complete treatment journey.",
  },
  {
    number: "06",
    question: "What if I have a dental emergency?",
    answer:
      "If you have an unexpected dental problem, contact our team as soon as possible. We will help understand the situation and guide you towards the appropriate care.",
  },
];

const FAQ = () => {
  const [activeFaq, setActiveFaq] = useState(0);

  const toggleFaq = (index) => {
    setActiveFaq(
      activeFaq === index ? null : index
    );
  };

  return (
    <section
      className="faq"
      id="faq"
    >

      {/* =========================================
          TOP BAR
      ========================================= */}

      <div className="faq-top">

        <div className="faq-top-left">

          <span>
            14
          </span>

          <span>
            Frequently asked
          </span>

        </div>

        <span className="faq-top-right">
          Answers before your first visit
        </span>

      </div>


      {/* =========================================
          HEADING
      ========================================= */}

      <div className="faq-heading">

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
          Questions
          <br />

          <span>
            are part
          </span>

          <br />

          <span>
            of the care.
          </span>
        </motion.h2>


        <motion.div
          className="faq-heading-copy"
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

          <span className="faq-heading-line" />

          <p>
            We've answered some of the things
            patients ask us most often. If you
            still have a question, just ask.
          </p>

        </motion.div>

      </div>


      {/* =========================================
          FAQ CONTENT
      ========================================= */}

      <div className="faq-layout">

        {/* LEFT SIDE */}

        <div className="faq-intro">

          <span className="faq-intro-label">
            Need more help?
          </span>

          <p>
            Can't find what you're looking for?
            Our team is always happy to talk
            through your questions.
          </p>

          <a href="#contact">
            Talk to our team
            <ArrowUpRight size={13} />
          </a>

        </div>


        {/* QUESTIONS */}

        <div className="faq-list">

          {faqs.map((faq, index) => {

            const isOpen =
              activeFaq === index;

            return (
              <motion.div
                className={`faq-item ${
                  isOpen ? "open" : ""
                }`}
                key={faq.number}
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.1,
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.05,
                }}
              >

                <button
                  type="button"
                  className="faq-question"
                  onClick={() =>
                    toggleFaq(index)
                  }
                  aria-expanded={isOpen}
                >

                  <span className="faq-number">
                    {faq.number}
                  </span>

                  <span className="faq-question-text">
                    {faq.question}
                  </span>

                  <span className="faq-plus">
                    <Plus size={15} />
                  </span>

                </button>


                <AnimatePresence initial={false}>

                  {isOpen && (

                    <motion.div
                      className="faq-answer-wrap"
                      initial={{
                        height: 0,
                        opacity: 0,
                      }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 0.3,
                        ease: "easeOut",
                      }}
                    >

                      <div className="faq-answer">

                        <p>
                          {faq.answer}
                        </p>

                      </div>

                    </motion.div>

                  )}

                </AnimatePresence>

              </motion.div>
            );
          })}

        </div>

      </div>


      {/* =========================================
          BOTTOM STATEMENT
      ========================================= */}

      <div className="faq-statement">

        <span>
          14 / FAQ
        </span>

        <p>
          Good dentistry starts with understanding.
        </p>

        <a href="#booking">
          Ask us in person
          <ArrowUpRight size={12} />
        </a>

      </div>


      {/* =========================================
          BOTTOM BAR
      ========================================= */}

      <div className="faq-bottom">

        <span>
          Frequently asked questions
        </span>

        <div />

        <span>
          Clarity · Comfort · Confidence
        </span>

        <a href="#booking">
          Book a visit
          <ArrowUpRight size={12} />
        </a>

      </div>

    </section>
  );
};

export default FAQ;