import type { Project } from "@/lib/projects";
import { activeProjects } from "@/lib/projects";
import { site } from "@/lib/site";
import { ArrowUpRight, BottomFooter } from "./common";

export function FooterRounded({ accent }: { accent?: string }) {
  return (
    <div className="footer-rounded-div" data-scroll-section="">
      <div className="rounded-div-wrap">
        <div className="rounded-div" style={accent ? { backgroundColor: accent } : undefined}></div>
      </div>
    </div>
  );
}

export function FooterMain() {
  return (
    <>
      <FooterRounded />
      <div className="footer-wrap footer-footer-wrap theme-dark" data-scroll-section="">
        <footer className="section footer" data-scroll="" data-scroll-speed="-4" data-scroll-position="bottom">
          <div className="container medium">
            <div className="row">
              <div className="flex-col">
                <div className="arrow">
                  <ArrowUpRight />
                </div>
                <h2>
                  <span>
                    <div className="profile-picture"></div> Let’s work{" "}
                  </span>
                  <span>together</span>
                </h2>
              </div>
            </div>
            <div className="row">
              <div className="flex-col">
                <div className="stripe"></div>
                <div className="btn-fixed">
                  <div
                    className="btn btn-round"
                    data-scroll=""
                    data-scroll-speed="-1"
                    data-scroll-direction="horizontal"
                    data-scroll-position="bottom"
                    data-scroll-offset="-50%, 0"
                  >
                    <a href="/contact" className="btn-click magnetic" data-strength="100" data-strength-text="50">
                      <div className="btn-fill"></div>
                      <span className="btn-text">
                        <span className="btn-text-inner">Get in touch</span>
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="flex-col">
                <div className="btn btn-normal">
                  <a
                    href={`mailto:${site.email}`}
                    className="btn-click magnetic"
                    data-strength="25"
                    data-strength-text="15"
                  >
                    <div className="btn-fill"></div>
                    <span className="btn-text">
                      <span className="btn-text-inner change">{site.email}</span>
                    </span>
                  </a>
                </div>
                <div className="btn btn-normal">
                  <a href={site.phoneHref} className="btn-click magnetic" data-strength="25" data-strength-text="15">
                    <div className="btn-fill"></div>
                    <span className="btn-text">
                      <span className="btn-text-inner change">{site.phone}</span>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <BottomFooter />
        </footer>
        <div className="overlay overlay-gradient"></div>
      </div>
    </>
  );
}

export function FooterCase({ next, accent }: { next: Project; accent: string }) {
  return (
    <>
      <FooterRounded accent={accent} />
      <div className="footer-wrap footer-case-wrap theme-dark" data-scroll-section="">
        <section
          className="section footer"
          data-scroll=""
          data-scroll-speed="-4"
          data-scroll-position="bottom"
          data-scroll-offset="-25%, 0%"
        >
          <div className="container medium">
            <a href={`/work/${next.slug}`} className="row next-case-btn">
              <div className="flex-col">
                <p>Next case</p>
                <h2>{next.title}</h2>
              </div>
              <div className="tile-image-wrap">
                <div className="tile-image">
                  <div
                    className="overlay overlay-image lazy"
                    data-scroll=""
                    data-scroll-speed="2.5"
                    data-scroll-position="bottom"
                    style={{
                      backgroundColor: next.accent,
                      backgroundPosition: "center center",
                      backgroundRepeat: "no-repeat",
                      backgroundSize: "cover",
                      backgroundImage: `url(${next.cover})`,
                    }}
                  ></div>
                </div>
              </div>
            </a>
            <div className="row">
              <div className="flex-col">
                <div className="stripe"></div>
              </div>
            </div>
            <div className="row">
              <div className="flex-col">
                <div className="btn btn-normal">
                  <a href="/work" className="btn-click magnetic" data-strength="25" data-strength-text="15">
                    <div className="btn-fill"></div>
                    <span className="btn-text">
                      <span className="btn-text-inner change">
                        All work
                        <div className="count-nr">{activeProjects.length}</div>
                      </span>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <BottomFooter />
        </section>
        <div className="overlay overlay-gradient"></div>
      </div>
    </>
  );
}

export function FooterContact() {
  return (
    <footer className="section footer footer-contact theme-dark" data-scroll-section="">
      <BottomFooter />
    </footer>
  );
}
