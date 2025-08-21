import React from "react";

interface Props {
  title: string;
  description: string;
}

const TitlePage = ({title,description}:Props) => {
  return (
    <div className="mt-5 md:mt-12">
      <h3 className="md:text-xl font-bold title-color">{title}</h3>
      <p className="text-gray text-sm md:text-base mt-1">{description}</p>
    </div>
  );
};

export default TitlePage;
