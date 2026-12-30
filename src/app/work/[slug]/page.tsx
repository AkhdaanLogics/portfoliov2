import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, NavBar } from "@/components/site/common";
import { FooterCase } from "@/components/site/footers";
import { getNextProject, getProject, projects } from "@/lib/projects";
import { site } from "@/lib/site";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: `${project.title} — Work`,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const next = getNextProject(project.slug);
  const galleryItems = [
    { src: project.gallery[1], speed: "1" },
    { src: project.cover, speed: null },
    { src: project.gallery[0], speed: "-1" },
  ];

  return (
    <>
      <section className="section case-top-wrap">
        <header
          className="section default-header case-header"
          data-scroll-section=""
        >
          <NavBar active="work" />
          <div className="container medium once-in">
            <div className="row">
              <div className="flex-col">
                <h1>{project.title}</h1>
              </div>
            </div>
          </div>
        </header>

        <section
          className="section case-intro once-in"
          data-scroll-section=""
        >
          <div className="container medium">
            <div className="row">
              <div className="flex-col">
                <h5>Role / Services</h5>
                <div className="stripe"></div>
                <ul>
                  <li>
                    <p>{project.services}</p>
                  </li>
                </ul>
              </div>
              <div className="flex-col">
                <h5>Credits</h5>
                <div className="stripe"></div>
                <ul>
                  <li>
                    <p>{project.credits}</p>
                  </li>
                </ul>
              </div>
              <div className="flex-col">
                <h5>Type &amp; year</h5>
                <div className="stripe"></div>
                <ul>
                  <li>
                    <p>{project.type}</p>
                  </li>{" "}
                  <li>
                    <p>{project.year}</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section
          className="section case-intro-image once-in block-padding-bottom"
          data-scroll-section=""
        >
          <div className="container">
            <div className="row">
              <div className="flex-col">
                <div className="btn-wrap theme-dark">
                  <div
                    className="btn btn-round"
                    data-scroll=""
                    data-scroll-speed="2"
                    data-scroll-position="top"
                  >
                    <a
                      href={site.github}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-click magnetic"
                      data-strength="100"
                      data-strength-text="50"
                    >
                      <div className="btn-fill"></div>
                      <span className="btn-text">
                        <span className="btn-text-inner">
                          GitHub{" "}
                          <div className="arrow">
                            <ArrowUpRight />
                          </div>
                        </span>
                      </span>
                    </a>
                  </div>
                </div>
                <div className="single-image">
                  <img
                    className="overlay lazy"
                    data-scroll=""
                    data-scroll-speed="-1"
                    src={project.cover}
                    alt=""
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </section>

      <section
        className="section single-block block-device block_0"
        style={{ backgroundColor: project.accent }}
        data-scroll-section=""
      >
        <div className="container">
          <div className="row device-nodevice">
            <div className="flex-col">
              <div className="device">
                <div className="single-image">
                  <img className="overlay overlay-image lazy" src={project.cover} alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section single-block block-fullwidth block_2"
        data-scroll-section=""
      >
        <div className="row">
          <div className="flex-col">
            <div className="single-image">
              <div
                className="overlay overlay-image"
                data-scroll=""
                data-scroll-speed="-3"
              >
                <img className="overlay" src={project.gallery[0]} alt="" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section single-block block-mobile-devices block_4"
        data-scroll-section=""
        style={{ backgroundColor: project.accent }}
      >
        <div className="container no-padding block-padding-sides amount-3">
          <div className="row device-nodevice">
            {galleryItems.map((item, index) => (
              <div className="flex-col block-padding-bottom" key={index}>
                <div
                  className="device"
                  {...(item.speed
                    ? {
                        "data-scroll": "",
                        "data-scroll-target": ".block_4",
                        "data-scroll-speed": item.speed,
                      }
                    : {})}
                >
                  <div className="single-image">
                    <img
                      className="overlay overlay-image lazy"
                      src={item.src}
                      alt=""
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FooterCase next={next} accent={project.accent} />
    </>
  );
}
