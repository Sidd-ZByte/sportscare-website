import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <motion.p
          className="tag"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Now Enrolling for Summer 2026
        </motion.p>

        <motion.h1
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Elevate Your Game <br />
          at <span>SportsCare</span>
        </motion.h1>

        <motion.p
          className="hero-desc"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          Premium basketball coaching focused on skill development,
          game IQ, and athletic performance for players of all levels.
        </motion.p>

        <div className="hero-buttons">
          <button className="primary-btn">Start Your Journey →</button>
          <button className="secondary-btn">Meet Our Coaches</button>
        </div>

        <div className="stats">
          <div>
            <h3>50+</h3>
            <p>Expert Coaches</p>
          </div>
          <div>
            <h3>2.5k</h3>
            <p>Active Students</p>
          </div>
          <div>
            <h3>15</h3>
            <p>Training Facilities</p>
          </div>
          <div>
            <h3>100%</h3>
            <p>Commitment</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;