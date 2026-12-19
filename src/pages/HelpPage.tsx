import React from "react";
import CdxMessage from "../components/codex/CdxMessage";
import CdxLink from "../components/codex/CdxLink";
const HelpPage: React.FC = () => {
  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
      <header style={{ marginBottom: "32px" }}>
        <h1
          style={{
            fontSize: "2rem",
            fontWeight: 400,
            color: "#202122",
            margin: "0 0 8px",
          }}
        >
          Help & Documentation
        </h1>
        <p style={{ color: "#54595d", margin: 0, lineHeight: 1.6 }}>
          Learn how to use the Audio Lexeme Matching Tool to add pronunciation
          audio to lexemes.
        </p>
      </header>

      <section
        style={{
          backgroundColor: "#f8f9fa",
          border: "1px solid #c8ccd1",
          borderRadius: "2px",
          padding: "24px",
          marginBottom: "32px",
        }}
      >
        <h2
          style={{
            fontSize: "1.5rem",
            fontWeight: 400,
            color: "#202122",
            margin: "0 0 12px",
          }}
        >
          Getting Started
        </h2>
        <p style={{ color: "#202122", lineHeight: 1.6, margin: "0 0 12px" }}>
          The Audio Lexeme Matching Tool helps you match audio files from
          Wikimedia Commons with lexemes on Wikidata. You can use it to add
          pronunciation audio statements (P443) to lexemes, improving the
          linguistic data available on Wikidata.
        </p>
        <div style={{ marginBottom: "12px" }}></div>
        <CdxMessage
          type="notice"
          message="The counts show how many forms in the selected language have
          pronunciation audio and how many do not."
        />

        <p style={{ color: "#202122", lineHeight: 1.6, margin: "0 0 8px" }}>
          Follow these steps to contribute:
        </p>
        <ol
          style={{
            color: "#202122",
            lineHeight: 1.6,
            paddingLeft: "24px",
            margin: 0,
          }}
        >
          <li style={{ marginBottom: "8px" }}>
            <strong>Choose a language</strong> from the language selector to
            load available pronunciation files from Commons.
          </li>
          <li style={{ marginBottom: "8px" }}>
            <strong>Choose a file</strong> from the pronunciation list to listen
            to the audio recording.
          </li>
          <li style={{ marginBottom: "8px" }}>
            <strong>Search</strong> Wikidata for lexeme forms matching the
            spoken word.
          </li>
          <li style={{ marginBottom: "8px" }}>
            <strong>Match</strong> the recording by selecting the correct
            candidate form and confirming to publish the pronunciation statement
            (P443) on Wikidata.
          </li>
        </ol>
      </section>

      <section style={{ marginBottom: "32px" }}>
        <h2
          style={{
            fontSize: "1.5rem",
            fontWeight: 400,
            color: "#202122",
            margin: "0 0 16px",
          }}
        >
          Frequently Asked Questions
        </h2>

        <div
          style={{
            marginBottom: "16px",
            paddingBottom: "16px",
            borderBottom: "1px solid #eaecf0",
          }}
        >
          <h3
            style={{
              fontSize: "1rem",
              fontWeight: 700,
              color: "#202122",
              margin: "0 0 6px",
            }}
          >
            What is a lexeme?
          </h3>
          <p style={{ color: "#202122", lineHeight: 1.6, margin: 0 }}>
            A lexeme in Wikidata represents a unit of lexical meaning, including
            all its forms. For example, the English lexeme &quot;run&quot;
            includes forms like &quot;runs&quot;, &quot;ran&quot;, and
            &quot;running&quot;.
          </p>
        </div>

        <div
          style={{
            marginBottom: "16px",
            paddingBottom: "16px",
            borderBottom: "1px solid #eaecf0",
          }}
        >
          <h3
            style={{
              fontSize: "1rem",
              fontWeight: 700,
              color: "#202122",
              margin: "0 0 6px",
            }}
          >
            How does matching work?
          </h3>
          <p style={{ color: "#202122", lineHeight: 1.6, margin: 0 }}>
            After choosing a language and selecting a recording, the tool
            searches Wikidata for lexeme forms that match the spoken word. You
            can also search for different words manually. Once you find the
            matching form candidate, click &quot;Match audio&quot; and confirm
            to publish the statement to Wikidata.
          </p>
        </div>

        <div
          style={{
            marginBottom: "16px",
            paddingBottom: "16px",
            borderBottom: "1px solid #eaecf0",
          }}
        >
          <h3
            style={{
              fontSize: "1rem",
              fontWeight: 700,
              color: "#202122",
              margin: "0 0 6px",
            }}
          >
            What is a pronunciation variety?
          </h3>
          <p style={{ color: "#202122", lineHeight: 1.6, margin: 0 }}>
            A pronunciation variety (P5237) specifies which variant of
            pronunciation the audio represents, such as &quot;Received
            Pronunciation&quot; for British English or &quot;General
            American&quot; for US English. This is optional but recommended when
            adding pronunciation audio.
          </p>
        </div>

        <div style={{ marginBottom: "16px" }}>
          <h3
            style={{
              fontSize: "1rem",
              fontWeight: 700,
              color: "#202122",
              margin: "0 0 6px",
            }}
          >
            Do I need to login?
          </h3>
          <p style={{ color: "#202122", lineHeight: 1.6, margin: 0 }}>
            Yes, you need to login with your Wikimedia account to add
            pronunciation statements to Wikidata. Your contributions will be
            tracked and credited to your account.
          </p>
        </div>
      </section>

      <section style={{ marginTop: "32px" }}>
        <hr
          style={{
            border: 0,
            borderTop: "1px solid #c8ccd1",
            marginBottom: "24px",
          }}
        />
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
            >
              WDAudioLex Live Tool
            </CdxLink>
          </li>
          <li>
            <CdxLink
              href="https://www.wikidata.org/wiki/Wikidata:Lexicographical_data"
              target="_blank"
              rel="noopener noreferrer"
            >
              Wikidata Lexicographical Data
            </CdxLink>
          </li>
          <li>
            <CdxLink
              href="https://commons.wikimedia.org/wiki/Commons:Pronunciation"
              target="_blank"
              rel="noopener noreferrer"
            >
              Wikimedia Commons Pronunciation Guide
            </CdxLink>
          </li>
          <li>
            <CdxLink
              href="https://www.wikidata.org/wiki/Property:P443"
              target="_blank"
              rel="noopener noreferrer"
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
