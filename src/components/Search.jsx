import React from 'react';

// Note: App passes props named `searchterm` and `setSearchterm` (lowercase),
// so keep the names in this component to match.
const Search = ({ searchterm, setSearchterm }) => {

    return (
        <div className="search">
            <div>
                {/* public assets are served from the site root */}
                <img src="/search.svg" alt="search" />
                {/* creating search input field */}
                <input
                    type="text"
                    placeholder="Search for a movie..."
                    // setting the value of the input to searchterm state
                    value={searchterm}
                    // updating the searchterm state on input change
                    onChange={(e) => setSearchterm(e.target.value)}
                />
            </div>

            {/* render the current search term for debugging */}
            {searchterm}
        </div>
    )
}

export default Search;