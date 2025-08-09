import React from "react";
import { useNavigate } from "react-router-dom";

const LandingPage = () => {
  const navigate = useNavigate();

  const domains = [
    { name: "Cultural", path: "/events/cultural" },
    { name: "Technical", path: "/events/technical" },
    { name: "Workshops & Learning", path: "/events/workshops" },
  ];

  const backgroundImageUrl =
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1470&q=80";

  return (
    <div style={{ fontFamily: "'Poppins', sans-serif" }}>
      {/* Hero Section */}
      <div
        className="landing-page d-flex flex-column justify-content-center align-items-center text-center text-white"
        style={{
          backgroundImage: `url(${backgroundImageUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "100vh",
          position: "relative",
          padding: "4rem 1rem",
        }}
      >
        <div
          className="overlay"
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(135deg, rgba(30,87,153,0.7), rgba(125,185,232,0.5))",
            zIndex: 1,
            backdropFilter: "blur(6px)",
          }}
        ></div>

        <div
          style={{
            position: "relative",
            zIndex: 2,
            maxWidth: "800px",
            backgroundColor: "rgba(255,255,255,0.1)",
            padding: "2rem",
            borderRadius: "15px",
            backdropFilter: "blur(10px)",
          }}
          className="fade-in"
        >
          <h1
            className="display-4 fw-bold mb-4"
            style={{ textShadow: "2px 2px 6px rgba(0,0,0,0.6)" }}
          >
            Welcome to Sankrithi
          </h1>
          <p
            className="lead mb-5"
            style={{
              textShadow: "1px 1px 4px rgba(0,0,0,0.5)",
              fontSize: "1.2rem",
              lineHeight: "1.6",
            }}
          >
            Experience the perfect blend of culture, technology, and creativity.
            From electrifying performances to cutting-edge innovations, and
            inspiring workshops — Sankrithi is where ideas and passion meet.
            Join us as we celebrate diversity, knowledge, and collaboration.
          </p>
        </div>
      </div>

      {/* About College & Platform Intro */}
      <div
        style={{
          background: "linear-gradient(135deg, #f7f7f7, #e6e9f0)",
          padding: "3rem 1rem",
        }}
      >
        <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontWeight: "700", marginBottom: "1.5rem", color: "#333" }}>
            About Adi Shankara College
          </h2>
          <p
            style={{
              fontSize: "1.1rem",
              lineHeight: "1.7",
              color: "#555",
              marginBottom: "2rem",
            }}
          >
            Adi Shankara Institute of Engineering & Technology is a premier
            institution dedicated to academic excellence, innovation, and holistic
            development. With state-of-the-art facilities and a vibrant campus life,
            it fosters a spirit of curiosity, collaboration, and creativity among
            students.
          </p>

          <h3 style={{ fontWeight: "600", marginBottom: "1rem", color: "#444" }}>
            Introducing the Sankrithi Event Platform
          </h3>
          <p
            style={{
              fontSize: "1rem",
              lineHeight: "1.6",
              color: "#666",
              marginBottom: "2rem",
            }}
          >
            This platform is your one-stop destination for exploring all upcoming
            cultural, technical, and workshop events. Easily register, stay updated,
            and connect with peers and faculty. Let’s make your event experience
            seamless and unforgettable.
          </p>

          <button
            onClick={() => navigate("/event-platform")}
            style={{
              backgroundColor: "#0069ff",
              color: "#fff",
              padding: "0.8rem 2rem",
              fontSize: "1rem",
              fontWeight: "600",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              transition: "all 0.3s ease",
              boxShadow: "0 6px 12px rgba(0,105,255,0.4)",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor = "#0052cc")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = "#0069ff")
            }
          >
            Go to Event Platform
          </button>
        </div>
      </div>

      {/* Domain Cards Section */}
      <div
        style={{
          background: "#fff",
          padding: "4rem 1rem",
        }}
      >
        <div className="d-flex justify-content-center gap-4 flex-wrap domain-container">
          {domains.map(({ name, path }) => (
            <div
              key={name}
              className="domain-card"
              onClick={() => navigate(path)}
              role="button"
              tabIndex={0}
              onKeyPress={(e) => {
                if (e.key === "Enter") navigate(path);
              }}
            >
              {name}
            </div>
          ))}
        </div>
      </div>

      {/* Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap');

        .fade-in {
          animation: fadeIn 1.5s ease forwards;
          opacity: 0;
        }
        @keyframes fadeIn {
          to { opacity: 1; }
        }

        .domain-card {
          background: rgba(0,105,255,0.85);
          color: white;
          width: 220px;
          height: 220px;
          display: flex;
          justify-content: center;
          align-items: center;
          font-weight: 700;
          font-size: 1.3rem;
          border-radius: 15px;
          box-shadow: 0 10px 15px rgba(0, 105, 255, 0.6);
          cursor: pointer;
          user-select: none;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .domain-card:hover,
        .domain-card:focus {
          transform: translateY(-8px) scale(1.05);
          box-shadow: 0 20px 30px rgba(0, 105, 255, 0.9);
          outline: none;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .domain-card {
            width: 160px;
            height: 160px;
            font-size: 1.1rem;
          }
        }
        @media (max-width: 480px) {
          .domain-card {
            width: 100%;
            max-width: 300px;
            height: 140px;
            margin-bottom: 1.2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default LandingPage;
