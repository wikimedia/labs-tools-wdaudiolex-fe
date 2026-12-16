import React from "react";
import { Link, useLocation } from "react-router-dom";
import { CdxButton } from "../../components/codex/CdxButton";
import { cdxIconHome, cdxIconUserAvatar, cdxIconNotice } from "@wikimedia/codex-icons";
import AccountMenu from "./AccountMenu";

function currentLink(pathname: string, path: string): { className: string; "aria-current": "page" } | undefined {
  const active = path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(`${path}/`);
  return active ? { className: "is-current", "aria-current": "page" } : undefined;
}

const Navbar: React.FC = () => {
  const { pathname } = useLocation();

  return (
    <header className="cdx-navbar">
      <div className="cdx-navbar__toolbar">
        <div className="cdx-navbar__brand">
          <img
            src="/logo.jpg"
            alt=""
            width={40}
            height={40}
            className="cdx-navbar__logo"
          />
          <span className="cdx-navbar__divider" aria-hidden="true" />
          <h1 className="cdx-navbar__title">Audio Lexeme Matching</h1>
        </div>
        
        <nav className="cdx-navbar__actions">
          <CdxButton
            action="quiet"
            component={Link}
            to="/"
            startIcon={cdxIconHome}
            ariaLabel="Go to Home"
            {...currentLink(pathname, "/")}
          >
            Home
          </CdxButton>
          <CdxButton
            action="quiet"
            component={Link}
            to="/contributions"
            startIcon={cdxIconUserAvatar}
            ariaLabel="Go to My Contributions"
            {...currentLink(pathname, "/contributions")}
          >
            My Contributions
          </CdxButton>
          <CdxButton
            action="quiet"
            component={Link}
            to="/help"
            startIcon={cdxIconNotice}
            ariaLabel="Go to Help"
            {...currentLink(pathname, "/help")}
          >
            Help
          </CdxButton>
          <AccountMenu />
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
