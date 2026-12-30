import { NavBar } from "@/components/site/common";
import { FooterContact } from "@/components/site/footers";

export default function NotFound() {
  return (
    <>
      <header
        className="section default-header full-height error-header theme-dark"
        data-scroll-section=""
      >
        <div className="overlay overlay-dark"></div>
        <NavBar />
        <div className="container medium">
          <div className="row once-in">
            <div className="flex-col">
              <h1>404</h1>
              <p>Page not found</p>
              <div className="stripe"></div>
              <div className="btn-row">
                <div className="btn btn-normal">
                  <a
                    href="/"
                    className="btn-click magnetic"
                    data-strength="25"
                    data-strength-text="15"
                  >
                    <div className="btn-fill"></div>
                    <span className="btn-text">
                      <span className="btn-text-inner change">Back home</span>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      <FooterContact />
    </>
  );
}
