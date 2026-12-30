import {
  ColumnsIcon,
  NavBar,
  RowsIcon,
} from "@/components/site/common";
import { FooterMain } from "@/components/site/footers";
import {
  activeProjects,
  categoryClass,
  countByCategory,
} from "@/lib/projects";

const FILTERS = [
  { key: "all", label: "All", className: "all-btn", count: activeProjects.length },
  { key: "ai", label: "AI", className: "ai-btn", count: countByCategory("AI") },
  { key: "web", label: "Web", className: "web-btn", count: countByCategory("Web") },
  { key: "tools", label: "Tools", className: "tools-btn", count: countByCategory("Tools") },
];

export default function WorkPage() {
  return (
    <>
      <header className="section default-header work-header" data-scroll-section="">
        <NavBar active="work" />
        <div className="container medium">
          <div className="row">
            <div className="flex-col once-in">
              <h1>
                <span>Creating next level </span>
                <span>digital products</span>
              </h1>
            </div>
          </div>
        </div>
      </header>

      <section className="section work-filters" data-scroll-section="">
        <div className="container once-in">
          <div className="filter-row">
            <div className="toggle-row">
              {FILTERS.map((filter) => (
                <div
                  key={filter.key}
                  className={`btn btn-normal ${filter.className}${filter.key === "all" ? " active" : ""}`}
                >
                  <div
                    className="btn-click magnetic"
                    data-strength="25"
                    data-strength-text="15"
                  >
                    <div className="btn-fill"></div>
                    <span className="btn-text">
                      <span className="btn-text-inner change">
                        {filter.label}
                        <div className="count-nr">{filter.count}</div>
                      </span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="grid-row">
              <div className="btn btn-normal btn-icon rows-btn active">
                <div
                  className="btn-click magnetic"
                  data-strength="25"
                  data-strength-text="15"
                >
                  <div className="btn-fill"></div>
                  <span className="btn-text">
                    <span className="btn-text-inner change">
                      <RowsIcon />
                    </span>
                  </span>
                </div>
              </div>
              <div className="btn btn-normal btn-icon columns-btn">
                <div
                  className="btn-click magnetic"
                  data-strength="25"
                  data-strength-text="15"
                >
                  <div className="btn-fill"></div>
                  <span className="btn-text">
                    <span className="btn-text-inner change">
                      <ColumnsIcon />
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section-wrap section-wrap-work once-in"
        data-scroll-section=""
      >
        <section className="section work-grid small-work-grid grid-fade grid-rows-part visible">
          <div className="container">
            <div className="grid-sub-title">
              <div className="flex-col">
                <h5>Project</h5>
              </div>
              <div className="flex-col">
                <h5>Type</h5>
              </div>
              <div className="flex-col">
                <h5>Services</h5>
              </div>
              <div className="flex-col">
                <h5>Year</h5>
              </div>
            </div>
            <ul className="work-items mouse-pos-list-image-wrap all-active">
              {activeProjects.map((project) => (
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
                      <p>{project.type}</p>
                    </div>
                    <div className="flex-col animate">
                      <p>{project.services}</p>
                    </div>
                    <div className="flex-col animate">
                      <p>{project.year}</p>
                    </div>
                  </a>
                </li>
              ))}
              <div className="stripe last animate"></div>
            </ul>
          </div>
        </section>

        <section className="section work-tiles grid-fade grid-columns-part">
          <div className="container">
            <ul>
              {activeProjects.map((project) => (
                <li
                  key={project.slug}
                  className={`${categoryClass(project)} visible`}
                >
                  <div className="single-tile-wrap">
                    <a href={`/work/${project.slug}`} className="row">
                      <div className="flex-col">
                        <div className="tile-image">
                          <div
                            className="overlay overlay-color"
                            style={{ backgroundColor: project.accent }}
                          ></div>
                          <div
                            className="overlay overlay-image lazy"
                            style={{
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
      </section>

      <section
        className="section center-grid-btn center-grid-btn-archive"
        data-scroll-section=""
      >
        <div className="container">
          <div className="grid-after-btn">
            <div className="btn btn-normal btn-dark">
              <a
                href="/contact"
                className="btn-click magnetic"
                data-strength="25"
                data-strength-text="15"
              >
                <div className="btn-fill"></div>
                <span className="btn-text">
                  <span className="btn-text-inner change">Start a project</span>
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
