import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

import "./Doctors.css";

const doctors = [
  {
    name: "Dr. Ananya Rao",
    role: "Founder · Lead Dentist",
    specialty: "Cosmetic & Restorative Dentistry",
    description:
      "Creating natural, confident smiles through thoughtful treatment planning and precise clinical care.",
    image:
      "https://images.pexels.com/photos/31043310/pexels-photo-31043310.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    name: "Dr. Arjun Mehta",
    role: "Consultant Dentist",
    specialty: "Implant & General Dentistry",
    description:
      "Combining advanced techniques with a calm, patient-first approach to long-term oral health.",
    image:
      "https://images.pexels.com/photos/5355860/pexels-photo-5355860.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    name: "Dr. Meera Kapoor",
    role: "Consultant Dentist",
    specialty: "Preventive & Family Dentistry",
    description:
      "Making everyday dental care comfortable, simple and reassuring for every patient.",
    image:
      "https://images.pexels.com/photos/31043312/pexels-photo-31043312.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
];

const Doctors = () => {
  return (
    <section className="doctors" id="doctors">
      <div className="doctors-container">

        {/* HEADER */}
        <div className="doctors-heading">

          <motion.div
            className="doctors-title"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <span>Our dentists</span>

            <h2>
              Meet the people
              <br />
              <em>behind your smile.</em>
            </h2>
          </motion.div>

          <motion.p
            className="doctors-intro"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.65,
              delay: 0.1,
            }}
          >
            Experienced clinicians combining
            expertise with genuine attention
            to every patient.
          </motion.p>

        </div>


        {/* DOCTOR CARDS */}
        <div className="doctors-grid">

          {doctors.map((doctor, index) => (
            <motion.article
              className="doctor-card"
              key={doctor.name}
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
                amount: 0.15,
              }}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >

              {/* IMAGE */}
              <div className="doctor-image">

                <img
                  src={doctor.image}
                  alt={doctor.name}
                  loading="lazy"
                />

                <div className="doctor-image-shade" />

                <div className="doctor-image-role">
                  {doctor.role}
                </div>

              </div>


              {/* CONTENT */}
              <div className="doctor-content">

                <div className="doctor-specialty">
                  {doctor.specialty}
                </div>

                <div className="doctor-name-row">

                  <h3>
                    {doctor.name}
                  </h3>

                  <span className="doctor-arrow">
                    <ArrowUpRight size={14} />
                  </span>

                </div>

                <p>
                  {doctor.description}
                </p>

              </div>

            </motion.article>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Doctors;