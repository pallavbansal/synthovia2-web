import React, { useEffect } from "react";
import Image from "next/image";
import Sal from "sal.js";

const steps = [
  {
    count: "01",
    title: "Choose tool",
    desc: "Pick one of our tools designed for specific content needs."
  },
  {
    count: "02",
    title: "Add your inputs",
    desc: "Provide key details like your goal, audience, tone, and platform."
  },
  {
    count: "03",
    title: "Generate & review",
    desc: "Review the generated content, adjust inputs, or rewrite it."
  },
  {
    count: "04",
    title: "Download & use",
    desc: "Export and publish your ready-to-use content."
  }
];

const AdvanceTab = () => {
  useEffect(() => {
    Sal();
  }, []);

  return (
    <>
      <div className="row">
        <div className="col-lg-12">
          <div className="section-title text-center pb--60">
            <h4 className="subtitle">
              <span className="theme-gradient">HOW IT WORKS</span>
            </h4>
            <h2 className="title mb--0" style={{ fontSize: "42px", lineHeight: "1.25", fontWeight: "700" }}>
              From idea to finished<br /> content in <span className="theme-gradient">four steps</span>
            </h2>
          </div>
        </div>
      </div>

      <div className="row justify-content-center mb--60">
        <div className="col-lg-8 text-center">
          <div className="how-it-works-visual">
            <Image
              src="/images/split/split-1.png"
              width={650}
              height={380}
              alt="How it works flowchart"
              style={{
                maxWidth: "100%",
                height: "auto",
                objectFit: "contain"
              }}
            />
          </div>
        </div>
      </div>

      <div className="row g-4 justify-content-center">
        {steps.map((step, idx) => (
          <div className="col-lg-3 col-md-6 col-sm-12" key={idx}>
            <div className="how-it-works-step-card">
              <div className="step-count">
                <span className="theme-gradient">{step.count}</span>
              </div>
              <h4 className="step-title">
                {step.title}
              </h4>
              <p className="step-desc">
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .how-it-works-visual {
          position: relative;
          display: inline-block;
          padding: 24px;
          border-radius: 24px;
          background: rgba(22, 24, 30, 0.4);
          border: 1px solid rgba(128, 90, 245, 0.15);
          box-shadow: 0 0 40px rgba(128, 90, 245, 0.08);
          transition: all 0.5s ease;
        }
        .how-it-works-visual:hover {
          border-color: rgba(128, 90, 245, 0.35);
          box-shadow: 0 0 50px rgba(128, 90, 245, 0.18);
        }
        .how-it-works-step-card {
          background: rgba(22, 24, 30, 0.45);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 16px;
          padding: 30px 24px;
          height: 100%;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .how-it-works-step-card:hover {
          transform: translateY(-5px);
          border-color: rgba(128, 90, 245, 0.3);
          box-shadow: 0 10px 30px rgba(128, 90, 245, 0.08);
          background: rgba(22, 24, 30, 0.65);
        }
        .step-count {
          font-size: 36px;
          font-weight: 800;
          margin-bottom: 12px;
          line-height: 1;
        }
        .step-title {
          font-size: 18px;
          font-weight: 600;
          color: #ffffff;
          margin-bottom: 12px;
        }
        .step-desc {
          font-size: 14px;
          line-height: 1.6;
          color: var(--color-body);
          margin: 0;
        }
      `}</style>
    </>
  );
};

export default AdvanceTab;
