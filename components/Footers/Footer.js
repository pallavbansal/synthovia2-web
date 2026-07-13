import Image from "next/image";
import Link from "next/link";
import React from "react";

import FooterData from "../../data/footer.json";

import logo from "../../public/images/logo/logo.png";
import FooterProps from "./FooterProps";

const footerStyles = `
  .footer-tools-container {
    display: flex;
    flex-direction: row;
    gap: 40px;
    flex-wrap: nowrap;
    align-items: flex-start;
  }
  .rainbow-footer-widget .footer-link li:first-child {
    margin-top: 0 !important;
  }
  @media (max-width: 767px) {
    .footer-tools-container {
      flex-direction: column !important;
      gap: 15px !important;
    }
    .footer-tools-container ul {
      min-width: unset !important;
      width: 100% !important;
    }
  }
`;

const Footer = () => {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: footerStyles }} />
      <footer className="rainbow-footer footer-style-default footer-style-3 position-relative">
        <div className="footer-top">
          <div className="container">
            <div className="row justify-content-between">
              <div className="col-lg-4 col-md-6 col-sm-12 col-12">
                <div className="rainbow-footer-widget">
                  <div className="logo">
                    <Link href="/">
                      <Image
                        className="logo-light"
                        src={logo}
                        width={135}
                        height={35}
                        alt="ChatBot Logo"
                      />
                    </Link>
                  </div>
                  <p className="b1 desc-text">
                    Six AI tools to write your ads, captions, emails, copy, SEO, and scripts — faster
                  </p>
                </div>
              </div>

              <div className="col-lg-3 col-md-6 col-sm-12 col-12">
                <div className="rainbow-footer-widget">
                  <div className="widget-menu-bottom">
                    <h4 className="title">Explore</h4>
                    <div className="inner">
                      <ul className="footer-link link-hover" style={{ margin: 0, padding: 0, listStyle: "none" }}>
                        <li>
                          <Link href="/#how-it-works">How it works</Link>
                        </li>
                        <li>
                          <Link href="/#features">Features</Link>
                        </li>
                        <li>
                          <Link href="/subscription-plan">Subscriptions</Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-5 col-md-12 col-sm-12 col-12">
                {FooterData &&
                  FooterData.footer.map((data, index) => {
                    const firstColumnItems = data.links[0]?.innerItem || [];
                    const secondColumnItems = data.services[0]?.innerItem || [];
                    return (
                      <div className="rainbow-footer-widget" key={index}>
                        <div className="widget-menu-bottom">
                          <h4 className="title">Tools</h4>
                          <div className="inner">
                            <div className="footer-tools-container">
                              <ul className="footer-link link-hover" style={{ margin: 0, padding: 0, listStyle: "none", minWidth: "180px", flex: "0 0 auto" }}>
                                {firstColumnItems.map((inner, i) => (
                                  <li key={i}>
                                    <Link href={inner.link}>{inner.text}</Link>
                                  </li>
                                ))}
                              </ul>
                              <ul className="footer-link link-hover" style={{ margin: 0, padding: 0, listStyle: "none", minWidth: "180px", flex: "0 0 auto" }}>
                                {secondColumnItems.map((inner, i) => (
                                  <li key={i}>
                                    <Link href={inner.link}>{inner.text}</Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>

              {/* <div className="col-lg-3 col-md-6 col-sm-6 col-12">
                {FooterData &&
                  FooterData.footer.map((data, index) => (
                    <div className="rainbow-footer-widget" key={index}>
                      <div className="widget-menu-top">
                        <h4 className="title">Contact</h4>
                        {data.contact.map((inner, i) => (
                          <div className="inner" key={i}>
                            <ul className="footer-link contact-link">
                              <li>
                                <i className="contact-icon fa-regular fa-location-dot"></i>
                                <Link href="#">{inner.location}</Link>
                              </li>
                              <li>
                                <i className="contact-icon fa-sharp fa-regular fa-envelope"></i>
                                <Link href="#">{inner.mail}</Link>
                              </li>
                              <li>
                                <i className="contact-icon fa-regular fa-phone"></i>
                                <Link href="#">+{inner.number}</Link>
                              </li>
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
              </div> */}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
