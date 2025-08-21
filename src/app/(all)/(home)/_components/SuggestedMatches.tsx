import { Card } from "@/components";
import { data } from "@/utils/data";
import React from "react";

const SuggestedMatches = () => {
  return (
    <section className="mt-8">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-5 md:gap-x-5 md:gap-y-8">
          {data.map((item, idx) => (
            <Card {...item} key={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuggestedMatches;
