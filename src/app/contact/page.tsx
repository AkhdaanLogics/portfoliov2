import type { Metadata } from "next";
import { ArrowUpRight, NavBar } from "@/components/site/common";
import { FooterContact } from "@/components/site/footers";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with Muhammad Akhdaan — AI engineering, machine learning and modern web experiences.",
};

export default function ContactPage() {
  return (
    <>
      <header
        className="section default-header contact-header theme-dark"
        data-scroll-section=""
      >
        <NavBar active="contact" />
        <div className="container medium">
          <div className="row once-in">
            <div className="flex-col">
              <h1>
                <span>
                  <div className="profile-picture"></div> Let&apos;s start a{" "}
                </span>
                <span>project together</span>
              </h1>
            </div>
            <div className="flex-col">
              <div className="profile-picture"></div>
              <div className="arrow">
                <ArrowUpRight />
              </div>
            </div>
          </div>

          <div className="row once-in">
            <div className="flex-col">
              <form
                className="form"
                method="post"
                action="/contact"
                encType="multipart/form-data"
                noValidate
              >
                <div className="website-field">
                  <label className="label" htmlFor="form-tel">
                    Phone Number
                  </label>
                  <input
                    className="field"
                    type="text"
                    id="form-tel"
                    name="tel"
                    tabIndex={-1}
                  />
                </div>
                <div className="form-col">
                  <h5>01</h5>
                  <label className="label" htmlFor="form-name">
                    What&apos;s your name?
                  </label>
                  <input
                    className="field"
                    type="text"
                    id="form-name"
                    name="name"
                    required
                    placeholder="John Doe *"
                  />
                </div>
                <div className="form-col">
                  <h5>02</h5>
                  <label className="label" htmlFor="form-email">
                    What&apos;s your email?
                  </label>
                  <input
                    className="field"
                    type="email"
                    id="form-email"
                    name="email"
                    required
                    placeholder="john@doe.com *"
                  />
                </div>
                <div className="form-col">
                  <h5>03</h5>
                  <label className="label" htmlFor="form-company">
                    What&apos;s the name of your organization?
                  </label>
                  <input
                    className="field"
                    type="text"
                    id="form-company"
                    name="company"
                    required
                    placeholder="John & Doe ®"
                  />
                </div>
                <div className="form-col">
                  <h5>04</h5>
                  <label className="label" htmlFor="form-service">
                    What services are you looking for?
                  </label>
                  <input
                    className="field"
                    type="text"
                    id="form-service"
                    name="service"
                    required
                    placeholder="Machine Learning, AI Development ..."
                  />
                </div>
                <div className="form-col">
                  <h5>05</h5>
                  <label className="label" htmlFor="form-message">
                    Your message
                  </label>
                  <textarea
                    className="field"
                    id="form-message"
                    name="message"
                    rows={8}
                    required
                    placeholder="Hello Akhdaan, can you help me with ... *"
                  ></textarea>
                </div>
                <div className="btn-contact-send">
                  <div
                    className="btn btn-round"
                    data-scroll=""
                    data-scroll-speed="2"
                    data-scroll-offset="-50%, 0%"
                  >
                    <div
                      className="btn-click magnetic"
                      data-strength="100"
                      data-strength-text="50"
                    >
                      <div className="btn-fill"></div>
                      <span className="btn-text">
                        <input
                          type="submit"
                          name="submit"
                          value="Send it!"
                          className="form-btn"
                        />
                      </span>
                    </div>
                  </div>
                </div>
              </form>
            </div>

            <div className="flex-col">
              <h5>Contact Details</h5>
              <ul className="links-wrap">
                <li className="btn btn-link btn-link-external">
                  <a
                    href={`mailto:${site.email}`}
                    className="btn-click magnetic"
                    data-strength="20"
                    data-strength-text="10"
                  >
                    <span className="btn-text">
                      <span className="btn-text-inner">{site.email}</span>
                    </span>
                  </a>
                </li>
                <li className="btn btn-link btn-link-external">
                  <a
                    href={site.phoneHref}
                    className="btn-click magnetic"
                    data-strength="20"
                    data-strength-text="10"
                  >
                    <span className="btn-text">
                      <span className="btn-text-inner">{site.phone}</span>
                    </span>
                  </a>
                </li>
              </ul>
              <h5>Business Details</h5>
              <ul className="links-wrap">
                <li>
                  <p>Muhammad Akhdaan</p>
                </li>
                <li>
                  <p>AI Engineer &amp; Developer</p>
                </li>
                <li>
                  <p>Klaten, Central Java</p>
                </li>
                <li>
                  <p>Indonesia</p>
                </li>
              </ul>
              <h5>Socials</h5>
              <ul className="links-wrap">
                {site.socials.map((social) => (
                  <li className="btn btn-link btn-link-external" key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-click magnetic"
                      data-strength="20"
                      data-strength-text="10"
                    >
                      <span className="btn-text">
                        <span className="btn-text-inner">{social.label}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </header>

      <FooterContact />
    </>
  );
}
