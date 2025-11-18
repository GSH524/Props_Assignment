import React from "react";
import Tag from "./Tag";

const TeamCard = (props) => {
  const { url,name, role, experience, skills, aiScore, status } = props || {};
  const statusColors = {
    Active: "success",
    Bench: "warning",
    Interviewing: "primary",
  };
  return (
    <div
      className={`card shadow-sm ${aiScore>85 ? "border-primary" : ""}`}
      style={{ borderWidth: aiScore>85 ? "2px" : "1px" }}
    >
      <div className="card-body">
        <img src={url} alt="profile" style={{width:"200px", height:"250px"}}/>
        <h5 className="card-title fw-bold">{name}</h5>
        <h6 className="card-subtitle mb-2 text-muted">{role}</h6>

        <span className={`badge bg-${statusColors[status]} mb-3`}>
          {status}
        </span>

        <p className="mb-1">
          <strong>Experience:</strong> {experience} years
        </p>

        <p className={`fw-bold ${aiScore>85 ? "text-primary" : ""}`}>
          AI Score: {aiScore}
        </p>

        <div className="d-flex flex-wrap gap-2">
          {skills?.map((skill, i) => (
            <Tag key={i} label={skill} type="skill" />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamCard;
