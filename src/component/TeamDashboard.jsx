import React from "react";
import TeamCard from "./TeamCard";

const TeamDashboard = () => {
  return (
    <div className="container py-4">
      <h2 className="mb-4 text-center fw-bold">
        AI-Enabled Team Insights Panel
      </h2>

      <div className="row g-4">
        <div className="col-sm-6 col-md-4 col-lg-3">
          <TeamCard 
            url="https://img.freepik.com/free-photo/portrait-happy-businessman_329181-597.jpg?semt=ais_hybrid&w=740&q=80"
            name="Gudipati Srihari"
            role="Full stack Developer"
            experience={4}
            skills={["HTML","CSS","Javascript","Bootsrape","React.js","Node.js", "MongoDB", "Express"]}
            aiScore={90}
            status="Active"
          />
        </div>
        <div className="col-sm-6 col-md-4 col-lg-3">
          <TeamCard
          url="https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTExL3Jhd3BpeGVsb2ZmaWNlOF9hX3NtaWxpbmdfYXNhaW5fYnVzaW5lc3NtYW5fc2hha2luZ19oYW5kc193aXRoX180ZGUwYjEzOS0xZGRjLTQ3YTQtYTRhMi0zNDA0OWNhNGNmNTEtbTNtZDQ2ZHkucG5n.png"
            name="Gumma Naveen Kumar"
            role="Frontend Developer"
            experience={1}
            skills={["React.js", "HTML", "CSS","Javascript","Bootstrap"]}
            aiScore={80}
            status="Interviewing"
          />
        </div>
        <div className="col-sm-6 col-md-4 col-lg-3">
          <TeamCard
            url="https://img.freepik.com/free-photo/businesswoman-with-glasses-crossed-arms_1098-3347.jpg?semt=ais_hybrid&w=740&q=80"
            name="Ch Jhanvi"
            role="Database Administator"
            experience={3}
            skills={["MongoDB", "Express"]}
            aiScore={65}
            status="Bench"
          />
        </div>
        <div className="col-sm-6 col-md-4 col-lg-3">
          <TeamCard
           url="https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTA4L3Jhd3BpeGVsX29mZmljZV8zM19waG90b2dyYXBoeV9vZl9hbl9mb3JtYWxfc3R5bGVfY2xvdGhpbmdfb2ZfaV82MGRiOGNmNS1lODE0LTQ0NGEtYTYwNy0zYzNkMjhkODc2NzIucG5n.png"
            name="Induri Charan Ajay"
            role="MERN Stack Developer"
            experience={7}
            skills={["React.js","Node.js", "MongoDB", "Express"]}
            aiScore={87}
            status="Active"
          />
        </div>

      </div>
    </div>
  );
};

export default TeamDashboard;
