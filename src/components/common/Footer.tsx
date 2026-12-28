import React from "react";

import { CdxLink } from "../codex/CdxLink";

const labelStyle: React.CSSProperties = {
  color: "var(--color-placeholder, #72777d)",
  fontSize: "10px",
  fontWeight: 700,
};

const linkStyle: React.CSSProperties = {
  color: "var(--color-progressive, #36c)",
  textDecoration: "underline",
  whiteSpace: "nowrap",
};

const Footer: React.FC = () => {
  return (
    <footer
      style={{
        marginTop: "auto",
        backgroundColor: "var(--background-color-neutral-subtle, #f8f9fa)",
        borderTop: "1px solid var(--border-color-subtle, #c8ccd1)",
        height: 64,
        display: "flex",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "80rem",
          margin: "0 auto",
          padding: "0 16px",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={labelStyle}>Powered by</span>
          <CdxLink
            href="https://www.wikidata.org/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: "flex" }}
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/6/66/Wikidata-logo-en.svg"
              alt="Wikidata"
              style={{ width: 64, height: "auto", display: "block" }}
            />
          </CdxLink>
        </div>

        <p
          style={{
            color: "var(--color-placeholder, #72777d)",
            fontSize: "12px",
            textAlign: "center",
            margin: 0,
            flex: "1 1 auto",
            whiteSpace: "nowrap",
          }}
        >
          License for content: <strong>CC0 for data</strong>
          {", "}
          <strong>CC-BY-SA for text and media</strong>
          {" | "}
          <CdxLink
            href="https://phabricator.wikimedia.org/tag/wdaudiolex/"
            target="_blank"
            rel="noopener noreferrer"
            style={linkStyle}
          >
            Report technical problems on our phabricator board.
          </CdxLink>
          {" | "}
          <CdxLink href="/privacy" style={linkStyle}>
            Privacy
          </CdxLink>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
