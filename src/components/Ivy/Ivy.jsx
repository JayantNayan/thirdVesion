import { ArrowUpRight, CalendarDays, MessageCircle, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import "./Ivy.css";

const Ivy = () => {
  return (
    <section className="ivy" id="ivy">
      <div className="ivy-container">

        {/* INTRO */}
        <div className="ivy-header">
          <motion.div
            className="ivy-heading"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <span>AI Receptionist</span>

            <h2>
              Meet <em>Ivy.</em>
            </h2>
          </motion.div>

          <motion.p
            className="ivy-header-text"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.65,
              delay: 0.1,
            }}
          >
            Your always-on dental receptionist for
            questions, information and appointments.
          </motion.p>
        </div>


        {/* MAIN */}
        <div className="ivy-content">

          {/* INFO */}
          <motion.div
            className="ivy-info"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className="ivy-online">
              <span />
              Ivy is online
            </div>

            <p className="ivy-info-title">
              A simple way for patients
              to start their visit.
            </p>

            <p className="ivy-info-description">
              Ivy can answer common questions
              and help patients begin the booking
              process without waiting.
            </p>

            <div className="ivy-info-list">

              <div>
                <MessageCircle size={15} />
                <span>Answers patient questions</span>
              </div>

              <div>
                <CalendarDays size={15} />
                <span>Helps with appointments</span>
              </div>

            </div>
          </motion.div>


          {/* CHAT */}
          <motion.div
            className="ivy-chat"
            initial={{
              opacity: 0,
              y: 25,
              scale: 0.98,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
          >

            {/* CHAT HEADER */}
            <div className="ivy-chat-header">

              <div className="ivy-chat-brand">
                <div className="ivy-avatar">
                  <Sparkles size={12} />
                </div>

                <div>
                  <strong>Ivy</strong>
                  <span>AI Receptionist</span>
                </div>
              </div>

              <div className="ivy-chat-status">
                <span />
                Online
              </div>

            </div>


            {/* CHAT BODY */}
            <div className="ivy-chat-body">

              <div className="ivy-message ivy-ai">
                <div className="ivy-message-avatar">
                  <Sparkles size={9} />
                </div>

                <div className="ivy-message-content">
                  <span>Ivy</span>

                  <p>
                    Hi! How can I help you today?
                  </p>
                </div>
              </div>


              <div className="ivy-message ivy-user">
                <div className="ivy-message-content">
                  <span>You</span>

                  <p>
                    I'd like to book a dental
                    consultation.
                  </p>
                </div>
              </div>


              <div className="ivy-message ivy-ai">
                <div className="ivy-message-avatar">
                  <Sparkles size={9} />
                </div>

                <div className="ivy-message-content">
                  <span>Ivy</span>

                  <p>
                    Of course. Would you prefer
                    a weekday or Saturday?
                  </p>
                </div>
              </div>


              <div className="ivy-options">
                <button type="button">
                  Weekday
                  <ArrowUpRight size={10} />
                </button>

                <button type="button">
                  Saturday
                  <ArrowUpRight size={10} />
                </button>
              </div>

            </div>


            {/* INPUT */}
            <div className="ivy-input">
              <span>Ask Ivy anything...</span>

              <button type="button">
                <ArrowUpRight size={12} />
              </button>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Ivy;