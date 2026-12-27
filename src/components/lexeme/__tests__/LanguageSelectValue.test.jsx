/* eslint-env jest */
import React from "react";
import { render, screen } from "@testing-library/react";
import LanguageSelect from "../LanguageSelect";

const spanish = { label: "Spanish", iso: "es", iso3: "spa", qid: "Q1321" };
const korean = { label: "Korean", iso: "ko", iso3: "kor", qid: "Q9176" };

describe( "LanguageSelect value", () => {
	test( "shows the selected language, not the first one", () => {
		render(
			<LanguageSelect
				languages={[ spanish, korean ]}
				value={korean}
				loading={false}
				onChange={jest.fn()}
			/>
		);

		expect( screen.getByLabelText( "Language" ) ).toHaveValue( "Q9176" );
	} );
} );
