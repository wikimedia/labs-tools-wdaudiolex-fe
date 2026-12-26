/* eslint-env jest */
import React from "react";
import { render, screen, fireEvent, within } from "@testing-library/react";
import PronunciationFileList from "../PronunciationFileList";

function makeFile( word, speaker ) {
	return {
		title: `File:LL-Q1860 (eng)-${speaker}-${word}.wav`,
		url: null,
		iso3: "eng",
		lang_qid: "Q1860",
		speaker,
		word,
		transcription: null
	};
}

const files = [
	makeFile( "apple", "Alice" ),
	makeFile( "banana", "Bob" ),
	makeFile( "cherry", "Alice" )
];

function renderList( props = {} ) {
	return render(
		<PronunciationFileList
			files={files}
			loading={false}
			error={null}
			selectedTitle={null}
			onSelect={jest.fn()}
			{...props}
		/>
	);
}

function rowWords() {
	const list = screen.getByRole( "list", { name: "Pronunciation files" } );
	return within( list ).getAllByRole( "button" ).map( ( row ) => row.textContent );
}

describe( "PronunciationFileList filter", () => {
	test( "shows an empty filter field that is not the Wikidata search", () => {
		renderList();

		const filter = screen.getByLabelText( "Filter files" );
		expect( filter ).toHaveValue( "" );
		expect( screen.queryByLabelText( "Search Wikidata" ) ).not.toBeInTheDocument();
		expect( rowWords() ).toHaveLength( 3 );
	} );

	test( "typing narrows the list by word or speaker", () => {
		renderList();
		const filter = screen.getByLabelText( "Filter files" );

		fireEvent.change( filter, { target: { value: "BAN" } } );
		expect( rowWords() ).toHaveLength( 1 );
		expect( rowWords()[ 0 ] ).toContain( "banana" );

		fireEvent.change( filter, { target: { value: "alice" } } );
		expect( rowWords() ).toHaveLength( 2 );
	} );

	test( "clearing the filter restores the unfiltered list", () => {
		renderList();
		const filter = screen.getByLabelText( "Filter files" );
		const before = rowWords();

		fireEvent.change( filter, { target: { value: "cherry" } } );
		expect( rowWords() ).toHaveLength( 1 );

		fireEvent.click( screen.getByRole( "button", { name: "Clear filter" } ) );
		expect( filter ).toHaveValue( "" );
		expect( rowWords() ).toEqual( before );
	} );

	test( "shows a message when nothing matches", () => {
		renderList();

		fireEvent.change( screen.getByLabelText( "Filter files" ), { target: { value: "zzz" } } );
		expect( screen.getByText( /No files match/ ) ).toBeInTheDocument();
		expect( screen.queryByRole( "list", { name: "Pronunciation files" } ) ).not.toBeInTheDocument();
	} );

	test( "hides the filter while loading or when there are no files", () => {
		renderList( { files: [], loading: true } );
		expect( screen.queryByLabelText( "Filter files" ) ).not.toBeInTheDocument();
	} );

	test( "shows the empty message when there are no files", () => {
		renderList( { files: [] } );
		expect( screen.getByText( "No pronunciation files for this language." ) ).toBeInTheDocument();
	} );
} );
