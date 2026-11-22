/* eslint-env jest */
import React from "react";
import { render, screen } from "@testing-library/react";
import FileMatchPanel from "../FileMatchPanel";
import { matchLexemes } from "../../../services/api";

jest.mock( "../../../services/api", () => ( {
	addPronunciation: jest.fn(),
	apiErrorMessage: jest.fn( () => "error" ),
	matchLexemes: jest.fn(),
	startLogin: jest.fn()
} ) );

const file = {
	title: "File:LL-Q1860 (eng)-Example-dog.wav",
	url: null,
	iso3: "eng",
	lang_qid: "Q1860",
	speaker: "Example",
	word: "dog",
	transcription: null
};

function candidate( overrides ) {
	return {
		lexeme_id: "L1",
		form_id: "L1-F1",
		lemma: "dog",
		lemma_language: "en",
		description: "domestic animal",
		language_qid: "Q1860",
		form_representation: "dog",
		grammatical_features: [],
		confidence: "exact",
		already_has_audio: false,
		matched_on: "form",
		...overrides
	};
}

function renderWithCandidates( candidates ) {
	matchLexemes.mockResolvedValue( {
		language: {},
		results: [ { title: file.title, word: "dog", url: null, candidates } ]
	} );
	render(
		<FileMatchPanel file={file} lang="en" langQid="Q1860" languageLabel="English" />
	);
}

describe( "FileMatchPanel grammatical features", () => {
	beforeEach( () => {
		sessionStorage.clear();
		localStorage.clear();
	} );

	test( "shows a link for each grammatical feature", async () => {
		renderWithCandidates( [ candidate( { grammatical_features: [ "Q110786" ] } ) ] );

		const link = await screen.findByRole( "link", { name: "Q110786" } );
		expect( link ).toHaveAttribute(
			"href",
			"https://www.wikidata.org/wiki/Special:EntityPage/Q110786"
		);
		expect( link ).toHaveAttribute( "target", "_blank" );
	} );

	test( "shows nothing extra when there are no grammatical features", async () => {
		renderWithCandidates( [ candidate( { grammatical_features: [] } ) ] );

		const formLink = await screen.findByRole( "link", { name: "L1-F1" } );
		expect( formLink.parentElement ).toHaveTextContent( /^L1-F1$/ );
		expect( screen.queryByRole( "link", { name: /^Q\d+$/ } ) ).not.toBeInTheDocument();
	} );
} );
