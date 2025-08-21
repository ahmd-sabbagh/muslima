import React from "react";
import Header from "../_components/Header";
import QuickOverview from "../_components/QuickOverview";
import SimilarMembers from "../_components/SimilarMembers";

const PersonPage = () => {
  return (
    <section>
      <Header />
      <QuickOverview />
      <SimilarMembers />
    </section>
  );
};

export default PersonPage;
