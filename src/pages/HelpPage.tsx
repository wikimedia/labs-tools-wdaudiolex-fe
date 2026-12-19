import React from "react";
import CdxMessage from "../components/codex/CdxMessage";
import CdxLink from "../components/codex/CdxLink";
const HelpPage: React.FC = () => {
  const sectionCardStyle: React.CSSProperties = {
    backgroundColor: "#ffffff",
    padding: "14px",
    marginBottom: "24px",
  };

  const stepItemStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "flex-start",
    gap: "12px",
    padding: "10px 12px",
    backgroundColor: "#f8f9fa",
    border: "1px solid #eaecf0",
    borderRadius: "4px",
  };

  const stepBadgeStyle: React.CSSProperties = {
    flexShrink: 0,
    width: "24px",
    height: "24px",
    borderRadius: "50%",
    backgroundColor: "#eaf3ff",
    border: "1px solid #3366cc",
    color: "#3366cc",
    fontSize: "0.8125rem",
    fontWeight: 700,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    lineHeight: 1,
  };

  const faqCardStyle: React.CSSProperties = {
    backgroundColor: "#ffffff",
    border: "1px solid #c8ccd1",
    borderRadius: "4px",
    padding: "16px 20px",
  };

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
       <style>{`
        .help-message-body .cdx-message--inline,
        .help-message-body .cdx-message__content {
          font-weight: 400;
        }
      `}</style>
      <header style={{ marginBottom: "28px" }}>
        <h1
          style={{
            fontSize: "1.5rem",
            fontWeight: 400,
            color: "#202122",
            margin: "0 0 8px",
          }}
        >
          Help & Documentation
        </h1>
        <p style={{ color: "#54595d", margin: 0 }}>
          Learn how to use the Audio Lexeme Matching Tool to add pronunciation
          audio to lexemes.
        </p>
      </header>

      <section style={sectionCardStyle}>
        <h2
          style={{
            fontSize: "1.375rem",
            fontWeight: 500,
            color: "#202122",
            margin: "0 0 12px",
          }}
        >
          Getting Started
        </h2>
        <p style={{ color: "#202122", lineHeight: 1.65, margin: "0 0 16px" }}>
          The Audio Lexeme Matching Tool helps you match audio files from
          Wikimedia Commons with lexemes on Wikidata. You can use it to add
          pronunciation audio statements (P443) to lexemes, improving the
          linguistic data available on Wikidata.
        </p>

        <div style={{ marginBottom: "20px" }} className="help-message-body">
          <CdxMessage
            type="notice"
            message="The counts show how many forms in the selected language have pronunciation audio and how many do not."
          />
        </div>

        <p
          style={{
            color: "#202122",
            fontWeight: 600,
            lineHeight: 1.6,
            margin: "0 0 12px",
          }}
        >
          Follow these steps to contribute:
        </p>

        <ol
          style={{
            listStyle: "none",
            padding: 0,
            margin: 0,
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            color: "#202122",
            lineHeight: 1.6,
          }}
        >
          <li style={stepItemStyle}>
            <span style={stepBadgeStyle} aria-hidden="true">
              1
            </span>
            <span>
              <strong>Choose a language</strong> from the language selector to
              load available pronunciation files from Commons.
            </span>
          </li>
          <li style={stepItemStyle}>
            <span style={stepBadgeStyle} aria-hidden="true">
              2
            </span>
            <span>
              <strong>Choose a file</strong> from the pronunciation list to
              listen to the audio recording.
            </span>
          </li>
          <li style={stepItemStyle}>
            <span style={stepBadgeStyle} aria-hidden="true">
              3
            </span>
            <span>
              <strong>Search</strong> Wikidata for lexeme forms matching the
              spoken word.
            </span>
          </li>
          <li style={stepItemStyle}>
            <span style={stepBadgeStyle} aria-hidden="true">
              4
            </span>
            <span>
              <strong>Match</strong> the recording by selecting the correct
              candidate form and confirming to publish the pronunciation
              statement (P443) on Wikidata.
            </span>
          </li>
        </ol>
      </section>

      <section style={sectionCardStyle}>
        <h2
          style={{
            fontSize: "1.375rem",
            fontWeight: 500,
            color: "#202122",
            margin: "0 0 14px",
          }}
        >
          Frequently Asked Questions
        </h2>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          <div style={faqCardStyle} className="help-message-body">
            <h3
              style={{
                fontSize: "1rem",
                fontWeight: 700,
                color: "#202122",
                margin: "0 0 10px",
              }}
            >
              What is a lexeme?
            </h3>
            <CdxMessage
              type="notice"
              message='A lexeme in Wikidata represents a unit of lexical meaning, including all its forms. For example, the English lexeme "run" includes forms like "runs", "ran", and "running".'
            />
          </div>

          <div style={faqCardStyle} className="help-message-body">
            <h3
              style={{
                fontSize: "1rem",
                fontWeight: 700,
                color: "#202122",
                margin: "0 0 10px",
              }}
            >
              How does matching work?
            </h3>
            <CdxMessage
              type="notice"
              message='After choosing a language and selecting a recording, the tool searches Wikidata for lexeme forms that match the spoken word. You can also search for different words manually. Once you find the matching form candidate, click "Match audio" and confirm to publish the statement to Wikidata.'
            />
          </div>

          <div style={faqCardStyle} className="help-message-body">
            <h3
              style={{
                fontSize: "1rem",
                fontWeight: 700,
                color: "#202122",
                margin: "0 0 10px",
              }}
            >
              What is a pronunciation variety?
            </h3>
            <CdxMessage
              type="notice"
              message='A pronunciation variety (P5237) specifies which variant of pronunciation the audio represents, such as "Received Pronunciation" for British English or "General American" for US English. This is optional but recommended when adding pronunciation audio.'
            />
          </div>

          <div style={faqCardStyle} className="help-message-body">
            <h3
              style={{
                fontSize: "1rem",
                fontWeight: 700,
                color: "#202122",
                margin: "0 0 10px",
              }}
            >
              Do I need to login?
            </h3>
            <CdxMessage
              type="notice"
              message="Yes, you need to login with your Wikimedia account to add pronunciation statements to Wikidata. Your contributions will be tracked and credited to your account."
            />
          </div>
        <details style={faqCardStyle} className="help-message-body">
            <summary
              style={{
                fontSize: "1rem",
                fontWeight: 700,
                color: "#202122",
                cursor: "pointer",
              }}
            >
              How does matching audio affect other forms of a lexeme?
            </summary>
            <CdxMessage
              type="notice"
              message="A lexeme can have multiple forms, such as F1, F2, and F3. When you match a recording, it is added only to the form you select and confirm. The other forms remain unchanged."
            />
            <p>
              See{" "}
              <CdxLink href="https://www.wikidata.org/wiki/Lexeme:L1883">
                Lexeme:L1883
              </CdxLink>{" "}
              for an example.
            </p>
          </details>
        </div>
      </section>
      <section style={sectionCardStyle}>
        <h2
          style={{
            fontSize: "1.25rem",
            fontWeight: 400,
            color: "#202122",
            margin: "0 0 12px",
          }}
        >
          Resources
        </h2>
        <ul style={{ lineHeight: 1.8, margin: 0 }}>
          <li>
            <CdxLink
              href={"https:" + "/" + "/wdaudiolex.toolforge.org"}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#36c" }}
            >
              WDAudioLex Live Tool
            </CdxLink>
          </li>
          <li>
            <CdxLink
              href="https://www.wikidata.org/wiki/Wikidata:Lexicographical_data"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#36c" }}
            >
              Wikidata Lexicographical Data
            </CdxLink>
          </li>
          <li>
            <CdxLink
              href="https://commons.wikimedia.org/wiki/Commons:Pronunciation"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#36c" }}
            >
              Wikimedia Commons Pronunciation Guide
            </CdxLink>
          </li>
          <li>
            <CdxLink
              href="https://www.wikidata.org/wiki/Property:P443"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#36c" }}
            >
              Pronunciation Audio Property (P443)
            </CdxLink>
          </li>
        </ul>
      </section>
    </div>
  );
};

export default HelpPage;
