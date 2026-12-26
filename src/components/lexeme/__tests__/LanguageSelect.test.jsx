/* eslint-env jest */
import React from "react";
import { render, screen } from "@testing-library/react";
import LanguageSelect from "../LanguageSelect";

const languages = [
	{ label: "Igbo", iso: "ig", iso3: "ibo", qid: "Q33578" }
];

describe( "LanguageSelect", () => {
	test( "shows the label of the language it is given", () => {
		render(
			<LanguageSelect
				languages={languages}
				value={null}
				loading={false}
				onChange={jest.fn()}
			/>
		);

		expect( screen.getByRole( "option", { name: "Igbo (ig · ibo · Q33578)" } ) ).toBeInTheDocument();
	} );
} );
