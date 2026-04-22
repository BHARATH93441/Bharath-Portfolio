import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer Intern</h4>
                <h5>Nurture Infotech</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Gained practical experience in full stack web development. Worked
              on building responsive web applications and improving UI design.
              Duration: 30 Days.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Frontend Developer Intern</h4>
                <h5>Tech Volt Software, Coimbatore</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Learned real-world development practices and project
              workflows. Improved skills in frontend and backend integration.
              Duration: 15 Days.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
