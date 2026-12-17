import React from 'react';
import SearchPage from '@theme-original/SearchPage';
import { HtmlClassNameProvider } from '@docusaurus/theme-common';

export default function SearchPageWrapper(props) {
  return (
    <HtmlClassNameProvider className="search-page">
      <SearchPage {...props} />
    </HtmlClassNameProvider>
  );
}
