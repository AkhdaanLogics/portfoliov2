import {
  ArrowUpRight,
  DigitalBall,
  HangerSvg,
  NavBar,
} from "@/components/site/common";
import { FooterMain } from "@/components/site/footers";
import {
  activeProjects,
  categoryClass,
  featuredProjects,
} from "@/lib/projects";
import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <header className="section home-header theme-dark" data-scroll-section="">
        <div
          className="overlay personal-image no-select once-in"
          data-scroll=""
          data-scroll-speed="-3"
          data-scroll-position="top"
        >
          <img src="/media/image.jpg" alt="" />
        </div>
        <div className="overlay get-height once-in once-in-secondary">
          <div className="hanger">
            <p>
              <span>Located </span>
              <span>in </span>
              <span>{site.city}</span>
            </p>
            <HangerSvg />
            <DigitalBall />
          </div>
        </div>
        <NavBar />
        <div className="container once-in once-in-secondary">
          <div className="row">
            <div className="flex-col">
              <div
                className="header-above-h4"
                data-scroll=""
                data-scroll-speed="1"
              >
                <div className="arrow big">
                  <ArrowUpRight />
                </div>
              </div>
              <h4>
                <span>AI Engineer</span> &amp; Developer
              </h4>
            </div>
          </div>
        </div>
        <div className="big-name">
          <div
            className="name-h1"
            data-scroll=""
            data-scroll-direction="horizontal"
            data-scroll-speed="4"
            data-scroll-position="top"
          >
            <div className="name-wrap">
              <h1 className="no-select once-in once-in-secondary">
                Muhammad Akhdaan<span className="spacer">—</span>
              </h1>
            </div>
          </div>
        </div>
        <div className="white-block"></div>
      </header>

      <section className="section home-intro" data-scroll-section="">
        <div className="container medium">
          <div className="row">
            <div className="flex-col">
              <h4 className="span-lines animate">
                Helping brands stand out in the AI era. Together we will set the
                new status quo. No nonsense, always on the cutting edge.
              </h4>
            </div>
            <div className="flex-col">
              <div className="text-wrap fade-in animate">
                <p>{site.intro}</p>
              </div>
              <div className="btn btn-round" data-scroll="" data-scroll-speed="2">
                <a
                  href="/about"
                  className="btn-click magnetic"
                  data-strength="100"
                  data-strength-text="50"
                >
                  <div className="btn-fill"></div>
                  <span className="btn-text">
                    <span className="btn-text-inner">About me</span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section work-grid large-work-grid"
        data-scroll-section=""
      >
        <div className="container">
          <div className="grid-sub-title">
            <div className="flex-col">
              <h5>Recent work</h5>
            </div>
          </div>
          <ul className="work-items mouse-pos-list-image-wrap">
            {featuredProjects.map((project) => (
              <li
                key={project.slug}
                className={`${categoryClass(project)} visible`}
              >
                <div className="stripe animate"></div>
                <a href={`/work/${project.slug}`} className="row">
                  <div className="flex-col">
                    <h4>
                      <span>{project.title}</span>
                    </h4>
                  </div>
                  <div className="flex-col animate">
                    <p>{project.services}</p>
                  </div>
                </a>
              </li>
            ))}
            <div className="stripe last animate"></div>
          </ul>
        </div>
      </section>

      <section
        className="section work-tiles work-tiles-home"
        data-scroll-section=""
      >
        <div className="container">
          <ul>
            {featuredProjects.map((project) => (
              <li
                key={project.slug}
                className={`${categoryClass(project)} visible`}
              >
                <div className="single-tile-wrap">
                  <a href={`/work/${project.slug}`} className="row">
                    <div className="flex-col">
                      <div className="tile-image">
                        <div
                          className="overlay overlay-image lazy"
                          style={{
                            backgroundColor: project.accent,
                            backgroundPosition: "center center",
                            backgroundRepeat: "no-repeat",
                            backgroundSize: "cover",
                            backgroundImage: `url(${project.cover})`,
                          }}
                        ></div>
                      </div>
                    </div>
                    <div className="flex-col">
                      <h4>
                        <span>{project.title}</span>
                      </h4>
                      <div className="stripe"></div>
                    </div>
                    <div className="flex-col">
                      <p>{project.services}</p>
                    </div>
                    <div className="flex-col">
                      <p>{project.year}</p>
                    </div>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="section center-grid-btn center-grid-btn-home"
        data-scroll-section=""
        style={{ paddingBottom: "calc(var(--section-padding) - 2.5vw)" }}
      >
        <div className="container">
          <div className="grid-after-btn">
            <div className="btn btn-normal">
              <a
                href="/work"
                className="btn-click magnetic"
                data-strength="25"
                data-strength-text="15"
              >
                <div className="btn-fill"></div>
                <span className="btn-text">
                  <span className="btn-text-inner change">
                    More work
                    <div className="count-nr">{activeProjects.length}</div>
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <FooterMain />
    </>
  );
}
