import Link from "next/link";
import Image from "next/image";
import React from "react";

import TabData from "../../data/tabStyle.json";
import { useAppContext } from "@/context/Context";

const mobileStyles = `
  @media (min-width: 768px) {
    .generator-tab-defalt .nav-link {
      width: 340px !important;
      display: flex !important;
      justify-content: center !important;
      align-items: center !important;
      padding: 2px !important;
    }
    .generator-tab-defalt button span {
      width: 100% !important;
      white-space: nowrap !important;
      justify-content: flex-start !important;
      padding-left: 24px !important;
    }
  }
  @media (max-width: 767px) {
    .mobile-img-enhance {
      width: 100% !important;
      height: auto !important;
      object-fit: cover !important;
      max-width: 100% !important;
      border-radius: 14px !important;
      display: block !important;
    }
    .img-container-mobile {
      width: 100% !important;
      padding: 0 !important;
      margin: 0 !important;
    }
    .export-img,
    .img-bg-shape {
      border: none !important;
      background: none !important;
      box-shadow: none !important;
      padding: 0 !important;
      margin: 0 !important;
      width: 100% !important;
      display: block !important;
    }
    .export-img::before,
    .export-img::after,
    .img-bg-shape::before,
    .img-bg-shape::after {
      display: none !important;
    }
    .generator-tab-defalt .nav-link {
      height: auto !important;
      min-height: 58px !important;
      padding: 4px 8px !important;
    }
    .generator-tab-defalt button span {
      height: auto !important;
      min-height: 50px !important;
      padding-top: 4px !important;
      padding-bottom: 4px !important;
      align-items: center !important;
      line-height: 1.2 !important;
      text-align: left !important;
      white-space: normal !important;
    }
    .generator-tab-defalt button span .credits-tool-icon {
      flex-shrink: 0 !important;
    }
  }
`;

const TabStyleOne = () => {
  const { isLightTheme } = useAppContext();

  const getToolHref = (tab) => {
    const menuId = tab?.menuId;
    if (!menuId) return "#";
    return `/${String(menuId).replace(/^\/+/, "")}`;
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: mobileStyles }} />
      <div className="row row--30 align-items-center">
        <div className="col-lg-12">
          <div className="rainbow-default-tab style-three generator-tab-defalt">
            <ul className="nav nav-tabs tab-button" role="tablist">
              {TabData &&
                TabData.TabStyleOne.map((data, index) => (
                  <li
                    className="nav-item tabs__tab "
                    role="presentation"
                    key={index}
                  >
                    <button
                      className={`nav-link rainbow-gradient-btn without-shape-circle ${data.isSelect ? "active" : ""
                        }`}
                      id={`${data.menuId}-tab`}
                      data-bs-toggle="tab"
                      data-bs-target={`#${data.target}`}
                      type="button"
                      role="tab"
                      aria-controls={data.target}
                      aria-selected="false"
                    >
                      <span className="generator-icon">
                        {/* <Image
                          src={data.iconImg}
                          width={24}
                          height={24}
                          alt="Vedio Generator Icon"
                        /> */}
                        <div className="credits-tool-icon" style={{ fontSize: "15px", width: "40px", height: "40px", marginBottom: "0px", display: "flex", justifyContent: "center", alignItems: "center", flexShrink: 0 }}>
                          <i className={data.iconClass}></i>
                        </div>
                        {data.text}
                      </span>
                      <span className="border-bottom-style"></span>
                    </button>
                  </li>
                ))}
            </ul>

            <div className="rainbow-tab-content tab-content">
              {TabData &&
                TabData.TabStyleOne.map((tab, index) => (
                  <div
                    className={`tab-pane fade ${tab.isSelect ? "show active" : ""
                      }`}
                    id={tab.target}
                    role="tabpanel"
                    aria-labelledby={`${tab.menuId}-tab`}
                    key={index}
                  >
                    <div className="inner">
                      <div className="row align-items-center">
                        <div className="col-xl-6">
                          <div className="section-title">
                            <h2 className="title">{tab.title}</h2>
                            {tab.desc && <p className="description b1 mb--20">{tab.desc}</p>}
                            <div className="features-section">
                              <ul className="list-style--1">
                                {tab.subItem.map((item, i) => (
                                  <li key={i}>
                                    <i className="fa-regular fa-circle-check"></i>
                                    {item.text}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div className="read-more">
                              <Link
                                className="btn-default btn-large color-blacked"
                                href={getToolHref(tab)}
                              >
                                {tab.btnText || "Start Exploring Now"}
                                <i className="fa-sharp fa-solid fa-arrow-right ps-2"></i>
                              </Link>
                            </div>
                          </div>
                        </div>
                        <div className="col-xl-6 mt_md--30 mt_sm--30">
                          <div className="export-img">
                            <div className="inner-without-padding img-container-mobile">
                              <div className="export-img img-bg-shape">
                                <Link className="w-100 d-block" href={getToolHref(tab)} aria-label={`Open ${tab.text || "tool"}`}>
                                  <Image
                                    className="mobile-img-enhance"
                                    src={isLightTheme ? tab.img : tab.imgLight}
                                    width={569}
                                    height={483}
                                    alt="Chat example Image"
                                    style={{
                                      width: '100%',
                                      height: 'auto',
                                      objectFit: 'cover',
                                      borderRadius: '14px'
                                    }}
                                  />
                                </Link>
                                <div className="image-shape"></div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TabStyleOne;
