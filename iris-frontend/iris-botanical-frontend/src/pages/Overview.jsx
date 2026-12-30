import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Dna,
  Flower2,
  Microscope,
  ScanLine,
} from "lucide-react";

import MetricCard from "../components/MetricCard";
import FlowerArt from "../components/FlowerArt";
import BlurText from "../components/BlurText";
import { datasetSummary, species } from "../data/iris";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export default function Overview({ onNavigate }) {
  return (
    <motion.div
      className="page-enter"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* HERO SECTION */}
      <section className="hero-panel">
        <motion.div className="hero-copy" variants={containerVariants}>
          <motion.div className="eyebrow" variants={itemVariants}>
            <span className="eyebrow-line" />
            <BlurText
              text="A DIGITAL BOTANICAL FIELD GUIDE"
              delay={100}
              animateBy="words"
              direction="top"
            />
          </motion.div>

          <motion.h1 variants={itemVariants}>
            Where nature
            <br />
            meets <em>intelligence.</em>
          </motion.h1>

          <motion.p variants={itemVariants}>
            An exploration of the Iris genus through measurable morphology and
            machine learning. Identify a specimen by the geometry of its petals
            and sepals.
          </motion.p>

          <motion.button
            className="button-primary"
            onClick={() => onNavigate("identify")}
            whileHover={{ scale: 1.06, y: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            Identify a specimen
            <ArrowRight size={16} />
          </motion.button>

          <motion.div className="hero-footnote" variants={itemVariants}>
            <span>01 — SPECIMEN ANALYSIS</span>
            <span>SCIENTIFIC CLASSIFICATION</span>
          </motion.div>
        </motion.div>

        {/* FLOATING FLOWER */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <div className="hero-visual-note top">
            IRIS / MORPHOLOGY
            <br />
            PLATE Nº 001
          </div>

          <motion.div
            animate={{
              y: [0, -14, 0],
              rotate: [0, 2, 0, -2, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <FlowerArt type="versicolor" />
          </motion.div>

          <div className="hero-visual-note bottom">
            <span>IRIS VERSICOLOR</span>
            <span>FIG. 01</span>
          </div>

          <motion.div
            className="hero-stamp"
            initial={{ opacity: 0, rotate: -20, scale: 0.5 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            transition={{ delay: 1, duration: 0.7 }}
          >
            FIELD
            <br />
            STUDY
            <br />
            <b>2026</b>
          </motion.div>
        </motion.div>
      </section>

      {/* DATASET SECTION */}
      <motion.div className="section-heading-row" variants={itemVariants}>
        <div>
          <div className="eyebrow">THE DATASET</div>
          <h2>
            A small world, <em>beautifully varied.</em>
          </h2>
        </div>

        <span className="section-aside">
          CLASSIC FISHER IRIS DATASET
          <br />
          MULTIVARIATE OBSERVATIONS
        </span>
      </motion.div>

      <motion.div className="metric-grid" variants={containerVariants}>
        {datasetSummary.map((m, i) => (
          <motion.div
            key={m.label}
            variants={itemVariants}
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ duration: 0.25 }}
          >
            <MetricCard {...m} icon={[ScanLine, Flower2, Dna, Microscope][i]} />
          </motion.div>
        ))}
      </motion.div>

      {/* SPECIES SECTION */}
      <section className="species-overview">
        <motion.div className="section-heading-row" variants={itemVariants}>
          <div>
            <div className="eyebrow">THREE DISTINCT CLASSES</div>
            <h2>
              Meet the <em>specimens.</em>
            </h2>
          </div>

          <button
            className="text-button"
            onClick={() => onNavigate("identify")}
          >
            Start identification
            <ArrowUpRight size={15} />
          </button>
        </motion.div>

        <div className="species-overview-grid">
          {Object.entries(species).map(([key, flower], i) => (
            <motion.button
              className="species-tile"
              key={key}
              onClick={() => onNavigate("identify")}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -10, scale: 1.025 }}
              whileTap={{ scale: 0.97 }}
            >
              <FlowerArt type={key} />

              <div className="species-tile-info">
                <span className="mono-note">SPECIES 0{i + 1}</span>
                <h3>{flower.name}</h3>
                <p>{flower.common}</p>
              </div>

              <ArrowUpRight className="tile-arrow" size={17} />
            </motion.button>
          ))}
        </div>
      </section>

      {/* METHOD SECTION */}
      <motion.section
        className="method-strip"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        id="project-note"
      >
        <div className="method-number">01</div>

        <div>
          <div className="eyebrow">THE METHOD</div>
          <h2>
            Five neighbours.
            <br />
            <em>One informed prediction.</em>
          </h2>
        </div>

        <p>
          K-Nearest Neighbors compares a specimen's four measurements with
          labelled observations in feature space. The most common class among
          its nearest neighbours becomes the predicted species. Model
          performance will be shown only after verified backend metrics are
          connected.
        </p>
      </motion.section>
    </motion.div>
  );
}
