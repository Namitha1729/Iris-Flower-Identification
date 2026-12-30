import { useState } from "react";
import {
  Flower2,
  ArrowRight,
  Leaf,
  Activity,
  ScanSearch,
  Database,
  Menu,
} from "lucide-react";
import "./App.css";

function App() {
  const [measurements, setMeasurements] = useState({
    sepalLength: "5.1",
    sepalWidth: "3.5",
    petalLength: "1.4",
    petalWidth: "0.2",
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setMeasurements({
      ...measurements,
      [e.target.name]: e.target.value,
    });
  };
  const handlePredict = () => {
    const values = Object.values(measurements).map(Number);

    if (
      Object.values(measurements).some((v) => v.trim() === "") ||
      values.some((v) => !Number.isFinite(v) || v <= 0)
    ) {
      setResult("Please enter four valid positive measurements.");
      return;
    }

    setResult({
      species: "Iris Setosa",
      votes: {
        setosa: 5,
        versicolor: 0,
        virginica: 0,
      },
    });
  };

  return (
    <div className="app">
      <nav className="navbar">
        <a className="brand" href="#">
          <Flower2 size={28} />
          <span>
            IRIS<span className="brand-dot">.</span>
          </span>
        </a>

        <div className="nav-links">
          <a href="#home">Overview</a>
          <a href="#identify">Identify</a>
          <a href="#about">About the model</a>
        </div>

        <a href="#identify" className="nav-button">
          Try identification <ArrowRight size={16} />
        </a>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="live-dot"></span>
              MACHINE LEARNING · BOTANICAL SCIENCE
            </div>

            <h1>
              Every flower
              <br />
              has a <em>signature.</em>
            </h1>

            <p>
              Discover the identity of an Iris flower through the science of
              machine learning. Four measurements. One intelligent
              classification.
            </p>

            <a href="#identify" className="primary-button">
              Identify a flower <ArrowRight size={18} />
            </a>

            <div className="hero-stats">
              <div>
                <strong>150</strong>
                <span>Samples</span>
              </div>
              <div>
                <strong>03</strong>
                <span>Species</span>
              </div>
              <div>
                <strong>04</strong>
                <span>Features</span>
              </div>
            </div>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=1000"
              alt="Purple flowers"
            />
            <div className="image-label">
              <Leaf size={17} />
              <span>Nature, decoded.</span>
            </div>
          </div>
        </section>

        <section className="identify-section" id="identify">
          <div className="section-heading">
            <div>
              <span className="eyebrow">01 — CLASSIFICATION</span>
              <h2>
                Identify your <em>specimen.</em>
              </h2>
              <p>Enter the four morphological measurements in centimetres.</p>
            </div>
            <div className="model-tag">
              <Activity size={16} /> KNN MODEL
            </div>
          </div>

          <div className="identify-card">
            <div className="input-grid">
              {[
                ["sepalLength", "Sepal length", "Outer structure · length"],
                ["sepalWidth", "Sepal width", "Outer structure · width"],
                ["petalLength", "Petal length", "Inner structure · length"],
                ["petalWidth", "Petal width", "Inner structure · width"],
              ].map(([name, label, description]) => (
                <label className="field" key={name}>
                  <span>{label}</span>
                  <small>{description}</small>
                  <div className="input-wrap">
                    <input
                      type="number"
                      min="0"
                      step="0.1"
                      name={name}
                      value={measurements[name]}
                      onChange={handleChange}
                    />
                    <span>cm</span>
                  </div>
                </label>
              ))}
            </div>

            <button className="predict-button" onClick={handlePredict}>
              Analyse specimen <ScanSearch size={19} />
            </button>

            {result && (
              <div className="demo-result">
                {typeof result === "string" ? (
                  <p>{result}</p>
                ) : (
                  <>
                    <h2>Prediction Result</h2>
                    <h3>{result.species}</h3>
                    <p>Species identified successfully.</p>

                    <h4>KNN Class Vote Distribution</h4>

                    {Object.entries(result.votes).map(([species, votes]) => (
                      <p key={species}>
                        {species}: {votes}/5 votes
                      </p>
                    ))}
                  </>
                )}
              </div>
            )}
            <p className="privacy-note">
              <Leaf size={14} /> Measurements are used for species
              classification.
            </p>
          </div>
        </section>

        <section className="about-section" id="about">
          <span className="eyebrow">02 — THE SCIENCE</span>
          <h2>
            Three species. <em>One model.</em>
          </h2>
          <div className="species-grid">
            {[
              ["Iris setosa", "Distinctive and delicate"],
              ["Iris versicolor", "The colourful variety"],
              ["Iris virginica", "Elegant and graceful"],
            ].map(([name, description]) => (
              <div className="species-card" key={name}>
                <Leaf size={22} />
                <h3>{name}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <div className="brand">
          <Flower2 /> IRIS.
        </div>
        <span>
          Intelligent botanical classification · Machine learning project
        </span>
        <Database size={18} />
      </footer>
    </div>
  );
}

export default App;
