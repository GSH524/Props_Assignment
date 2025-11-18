import React from "react";

const Tag = (props) => {
    let {label, type}=props || {}
  const colorForHeadings = {
    skill: "bg-secondary",
    ai: "bg-primary",
    info: "bg-info",
    warn: "bg-warning",
    danger: "bg-danger",
  };

  return (
    <span className={`badge rounded-pill ${colorForHeadings[type] || "bg-secondary"}`}>
      {label}
    </span>
  );
};

export default Tag;
