import { site } from "@/lib/site";

export function ArrowUpRight() {
  return (
    <svg
      width="14px"
      height="14px"
      viewBox="0 0 14 14"
      version="1.1"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>arrow-up-right</title>
      <g id="Page-1" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
        <g id="Artboard" transform="translate(-1019.000000, -279.000000)" stroke="#FFFFFF" strokeWidth="1.5">
          <g
            id="arrow-up-right"
            transform="translate(1026.000000, 286.000000) rotate(90.000000) translate(-1026.000000, -286.000000) translate(1020.000000, 280.000000)"
          >
            <polyline id="Path" points="2.76923077 0 12 0 12 9.23076923"></polyline>
            <line x1="12" y1="0" x2="0" y2="12" id="Path"></line>
          </g>
        </g>
      </g>
    </svg>
  );
}

export function DigitalBall() {
  return (
    <div className="digital-ball">
      <div className="overlay"></div>
      <div className="globe">
        <div className="globe-wrap">
          <div className="circle"></div>
          <div className="circle"></div>
          <div className="circle"></div>
          <div className="circle-hor"></div>
          <div className="circle-hor-middle"></div>
        </div>
      </div>
    </div>
  );
}

export function HangerSvg() {
  return (
    <svg
      width="300px"
      height="121px"
      viewBox="0 0 300 121"
      version="1.1"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>Combined Shape</title>
      <g id="Page-1" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
        <g id="Artboard" transform="translate(0.000000, -366.000000)" fill="#1C1D20">
          <g
            id="Group"
            transform="translate(149.816828, 426.633657) rotate(90.000000) translate(-149.816828, -426.633657) translate(89.816828, 276.816828)"
          >
            <g
              id="Hanger"
              transform="translate(60.000000, 149.816828) rotate(-90.000000) translate(-60.000000, -149.816828) translate(-89.816828, 89.816828)"
            >
              <path
                d="M239.633657,0 C272.770742,1.0182436e-15 299.633657,26.862915 299.633657,60 C299.633657,93.137085 272.770742,120 239.633657,120 L0,120 L0,0 L239.633657,0 Z M239.633657,18.7755102 C216.866,18.7755102 198.409167,37.232343 198.409167,60 C198.409167,82.767657 216.866,101.22449 239.633657,101.22449 C262.401314,101.22449 280.858147,82.767657 280.858147,60 C280.858147,37.232343 262.401314,18.7755102 239.633657,18.7755102 Z"
                id="Combined-Shape"
              ></path>
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}

export function SparkleSvg() {
  return (
    <svg
      width="100px"
      height="100px"
      viewBox="0 0 100 100"
      version="1.1"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>Oval + Oval + Oval + Oval Mask</title>
      <g id="Page-1" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
        <g id="Artboard" transform="translate(-468.000000, -671.000000)" fill="#FFFFFF">
          <g id="Oval-+-Oval-+-Oval-+-Oval-Mask" transform="translate(468.000000, 671.000000)">
            <path
              d="M99.1731586,50.0066986 C71.9402858,50.4482381 50,72.6619049 50,100 L50,100 L49.9933014,99.1731586 C49.5517619,71.9402858 27.3380951,50 0,50 L0,50 L0.826841425,49.9933014 C28.0597142,49.5517619 50,27.3380951 50,0 L50,0 L50.0066986,0.826841425 C50.4482381,28.0597142 72.6619049,50 100,50 L100,50 Z"
              id="Combined-Shape"
            ></path>
          </g>
        </g>
      </g>
    </svg>
  );
}

export function BadgeSeal() {
  return (
    <svg width="102" height="101" viewBox="0 0 102 101" aria-hidden="true">
      <g fill="#999D9E" fillRule="evenodd">
        <defs>
          <path id="badge-circle" d="M51 18a33 33 0 1 1 0 66a33 33 0 1 1 0-66"></path>
        </defs>
        <text
          fontSize="5.4"
          letterSpacing="0.3"
          fontWeight="500"
          fill="#999D9E"
          fontFamily="'Dennis Sans', Arial, sans-serif"
        >
          <textPath href="#badge-circle" startOffset="0">
            AI ENGINEER • MACHINE LEARNING • FULL-STACK • INDONESIA •{" "}
          </textPath>
        </text>
      </g>
    </svg>
  );
}

export function BadgeMonogram() {
  return (
    <svg width="49" height="30" viewBox="0 0 49 30" aria-hidden="true">
      <path
        d="M5 26V5l7 12 7-12v21"
        style={{ fill: "none" }}
        stroke="#999D9E"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      ></path>
      <path
        d="M28 26L37 5h1l9 21M31.5 18h13"
        style={{ fill: "none" }}
        stroke="#999D9E"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      ></path>
    </svg>
  );
}

export function RowsIcon() {
  return (
    <svg style={{ width: "20px" }} width="20" height="19" viewBox="0 0 20 19">
      <g fill="currentColor" fillRule="evenodd">
        <path d="M0 6h20v1H0zM0 0h20v1H0zM0 12h20v1H0zM0 18h20v1H0z"></path>
      </g>
    </svg>
  );
}

export function ColumnsIcon() {
  return (
    <svg style={{ width: "20px" }} width="20" height="20" viewBox="0 0 20 20">
      <g fill="currentColor" fillRule="nonzero">
        <path d="M8 0H0v8h8V0zM7 1v6H1V1h6zM8 12H0v8h8v-8zm-1 1v6H1v-6h6zM20 0h-8v8h8V0zm-1 1v6h-6V1h6zM20 12h-8v8h8v-8zm-1 1v6h-6v-6h6z"></path>
      </g>
    </svg>
  );
}

export function BottomFooter() {
  return (
    <div className="container no-padding">
      <div className="row bottom-footer">
        <div className="flex-col">
          <div className="credits">
            <h5>Version</h5>
            <p>{site.year} © Edition</p>
          </div>
          <div className="time">
            <h5>Local time</h5>
            <p>
              <span id="timeSpan">00:00</span>
            </p>
          </div>
        </div>
        <div className="flex-col">
          <div className="socials">
            <h5>Socials</h5>
            <ul>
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
            <div className="stripe"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function NavBar({ active }: { active?: "work" | "about" | "contact" }) {
  return (
    <div className="nav-bar">
      <div className="credits-top">
        <div className="btn btn-link btn-left-top">
          <a href="/" className="btn-click magnetic" data-strength="20" data-strength-text="10">
            <span className="btn-text">
              <div className="credit">
                <span>©</span>
              </div>
              <div className="cbd">
                <span className="code-by">Code by </span>
                <span className="dennis">
                  <span className="dennis-span">Muhammad</span>{" "}
                  <span className="snellenberg">Akhdaan</span>
                </span>
              </div>
            </span>
          </a>
        </div>
      </div>
      <ul className="links-wrap">
        {site.nav.map((item) => {
          const isActive = active === item.label.toLowerCase();
          return (
            <li key={item.href} className={`btn btn-link${isActive ? " active" : ""}`}>
              <a href={item.href} className="btn-click magnetic" data-strength="20" data-strength-text="10">
                <span className="btn-text">
                  <span className="btn-text-inner">{item.label}</span>
                </span>
              </a>
            </li>
          );
        })}
        <li className="btn btn-link btn-menu">
          <div className="btn-click magnetic" data-strength="20" data-strength-text="10">
            <div className="btn-text">
              <span className="btn-text-inner">Menu</span>
            </div>
          </div>
        </li>
      </ul>
    </div>
  );
}
