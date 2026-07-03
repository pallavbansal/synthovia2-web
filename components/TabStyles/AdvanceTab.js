import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Sal from "sal.js";

import AdvanceTabData from "../../data/tabStyle.json";

const advanceTabStyles = `
  .advance-tab-button ul.nav-tabs {
    border-bottom: none !important;
    padding: 0 !important;
    margin: 0 !important;
    list-style: none !important;
  }
  .advance-tab-button li.nav-item {
    list-style: none !important;
  }
  .advance-tab-button .tab-button {
    display: block !important;
    padding: 20px !important;
    border-radius: 16px !important;
    background: #161618 !important;
    border: 1px solid rgba(255, 255, 255, 0.05) !important;
    transition: all 0.3s ease !important;
    height: 100% !important;
    text-align: left !important;
    text-decoration: none !important;
    position: relative !important;
    font-family: var(--font-primary) !important;
  }
  .advance-tab-button .tab-button:hover {
    border-color: rgba(255, 255, 255, 0.15) !important;
  }
  .advance-tab-button .tab-button.active {
    border-color: #7b2cbf !important;
    box-shadow: 0 4px 20px rgba(123, 44, 191, 0.15) !important;
  }
  .advance-tab-button .tab-button::before,
  .advance-tab-button .tab-button::after {
    display: none !important;
  }
  .advance-tab-button .tab-button .title {
    font-size: 20px !important;
    font-weight: 600 !important;
    margin: 0 !important;
    color: #ffffff !important;
    font-family: var(--font-primary) !important;
  }
  .advance-tab-button .tab-button p {
    font-size: 16px !important;
    color: #9ca3af !important;
    margin: 0 !important;
    line-height: 1.5 !important;
    font-family: var(--font-primary) !important;
  }
  .advance-tab-button .tab-button .theme-gradient {
    font-family: var(--font-primary) !important;
  }
`;

const AdvanceTab = () => {
  useEffect(() => {
    Sal();
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: advanceTabStyles }} />
      <div className="row">
        <div className="col-lg-12">
          <div className="section-title text-center mb--60">
            <h4 className="subtitle">
              <span className="theme-gradient">HOW IT WORKS</span>
            </h4>
            <h2 className="title mb--0">
              From idea to finished <br />
              content in <span className="theme-gradient">Four Steps</span>
            </h2>
          </div>
        </div>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-8 col-xl-6 col-12">
          <div className="tab-content">
            {AdvanceTabData &&
              AdvanceTabData.advanceTab.map((data, index) => (
                <div
                  className={`tab-pane fade ${
                    data.isSelect ? "show active" : ""
                  }`}
                  id={`${data.tabId}-${index + 1}`}
                  role="tabpanel"
                  aria-labelledby={`${data.target}-${index + 1}`}
                  key={index}
                >
                  <div className="thumbnail d-flex justify-content-center">
                    <div className="img-bg-shape" style={{
                      padding: '20px',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      borderRadius: '20px',
                      background: 'linear-gradient(92deg, rgba(122, 151, 255, 0.03) -0.65%, rgba(14, 12, 21, 0.03) 94.77%)',
                      maxWidth: '650px',
                      width: '100%',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center'
                    }}>
                      <Image
                        className="radius"
                        src={data.img}
                        width={650}
                        height={600}
                        alt="how it works step"
                        style={{ width: '100%', height: 'auto', borderRadius: '14px' }}
                      />
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      <div className="row mt--60">
        <div className="col-lg-12">
          <div className="advance-tab-button">
            <ul
              className="nav nav-tabs row g-4"
              id="myTab-3"
              role="tablist"
            >
              {AdvanceTabData &&
                AdvanceTabData.advanceTab.map((list, i) => {
                  const stepTitles = [
                    "Choose tool",
                    "Add your Inputs",
                    "Generate & review",
                    "Download & use"
                  ];
                  const stepDescs = [
                    "Pick one of our tools designed for specific content needs.",
                    "Provide key details like your goal, audience, tone, and platform.",
                    "Review the generated content, adjust inputs, or rewrite it.",
                    "Export and publish your ready-to-use content."
                  ];

                  return (
                    <li className="col-lg-3 col-md-6 col-12 nav-item" role="presentation" key={i}>
                      <a
                        href="#"
                        className={`nav-link tab-button ${
                          list.isSelect ? "active" : ""
                        }`}
                        id={`${list.target}-${i + 1}`}
                        data-bs-toggle="tab"
                        data-bs-target={`#${list.tabId}-${i + 1}`}
                        role="tab"
                        aria-controls={`${list.tabId}-${i + 1}`}
                        aria-selected={list.isSelect}
                      >
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          <span className="theme-gradient" style={{ fontSize: '20px', fontWeight: '700', lineHeight: '1' }}>
                            0{i + 1}
                          </span>
                          <h4 className="title">
                            {stepTitles[i]}
                          </h4>
                          <p>
                            {stepDescs[i]}
                          </p>
                        </div>
                      </a>
                    </li>
                  );
                })}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdvanceTab;
