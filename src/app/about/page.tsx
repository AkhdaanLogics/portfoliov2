import type { Metadata } from "next";
import {
  ArrowUpRight,
  BadgeMonogram,
  BadgeSeal,
  DigitalBall,
  NavBar,
  SparkleSvg,
} from "@/components/site/common";
import { FooterMain } from "@/components/site/footers";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: site.aboutIntro,
};

export default function AboutPage() {
  return (
    <>
      <header
        className="section default-header about-header"
        data-scroll-section=""
      >
        <NavBar active="about" />
        <div className="container medium once-in">
          <div className="row">
            <div className="flex-col">
              <h1>
                <span>{site.aboutHeadline[0]} </span>
                <span>{site.aboutHeadline[1]}</span>
              </h1>
            </div>
          </div>
        </div>
      </header>

      <section
        className="section no-padding line-globe once-in"
        data-scroll-section=""
      >
        <div className="container medium">
          <div className="row">
            <div className="flex-col">
              <div className="stripe"></div>
              <DigitalBall />
            </div>
          </div>
        </div>
      </section>

      <section className="section about-image once-in" data-scroll-section="">
        <div className="bottom-lightgray"></div>
        <div className="container">
          <div className="row">
            <div className="flex-col">
              <div className="arrow">
                <ArrowUpRight />
              </div>
              <p
                data-scroll=""
                data-scroll-speed="-1"
                data-scroll-position="top"
                data-scroll-offset="0%, -50%"
              >
                {site.aboutIntro}
              </p>
              <p
                data-scroll=""
                data-scroll-speed="-1"
                data-scroll-position="top"
                data-scroll-offset="0%, -50%"
              >
                <span
                  style={{ opacity: 0.5, display: "block", paddingTop: "0.5em" }}
                >
                  Always exploring
                  <span className="animate-dot">.</span>
                  <span className="animate-dot">.</span>
                  <span className="animate-dot">.</span>
                </span>
              </p>
            </div>
            <div className="flex-col">
              <div className="single-about-image">
                <div
                  className="overlay overlay-image"
                  data-scroll=""
                  data-scroll-speed="-2"
                  data-scroll-position="top"
                ></div>
                <div className="overlay"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section about-services" data-scroll-section="">
        <div className="container">
          <div className="row">
            <div className="flex-col">
              <h2>
                I can help you with <span className="animate-dot">.</span>
                <span className="animate-dot">.</span>
                <span className="animate-dot">.</span>
              </h2>
            </div>
          </div>
          <div className="row">
            <div className="flex-col">
              <h5>01</h5>
              <div className="stripe"></div>
              <h4>Machine Learning</h4>
              <p>
                End-to-end machine learning systems — from data pipelines and
                model training to evaluation and deployment. Models that are
                measured, monitored and built to be useful in production.
              </p>
            </div>
            <div className="flex-col">
              <h5>02</h5>
              <div className="stripe"></div>
              <h4>AI Engineering</h4>
              <p>
                LLM-powered products, retrieval pipelines, intelligent agents
                and APIs that turn models into reliable features. Fast
                interfaces, clean backends and intelligent behaviour working as
                one.
              </p>
            </div>
            <div className="flex-col">
              <h5>03</h5>
              <div className="stripe"></div>
              <h4>
                <span>
                  <SparkleSvg />
                </span>
                The full package
              </h4>
              <p>
                A complete product from concept to implementation — model,
                backend, interface and interaction. My sense for design and my
                engineering skills come together to ship products that feel
                considered from the first click.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section about-awwwards" data-scroll-section="">
        <div className="container medium">
          <div className="row">
            <div className="flex-col">
              <div className="single-image">
                <div
                  className="overlay"
                  data-scroll=""
                  data-scroll-speed="-1"
                ></div>
                <div className="overlay"></div>
              </div>
            </div>
            <div className="flex-col">
              <div className="awwwards-badge">
                <BadgeSeal />
                <BadgeMonogram />
              </div>
              <h2>
                Building in
                <br />
                the open
              </h2>
              <p>
                I build AI products in the open — sharing experiments, models
                and interfaces as they take shape. Machine learning systems and
                micro interactions have my full attention, and I care about how
                every detail feels.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FooterMain />
    </>
  );
}
