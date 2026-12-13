import TitleHeader from "../Components/TitleHeader";
import { skills } from "../constants";

const TechStack = () => (
  <section id="skills" className="flex-center section-padding">
    <div className="w-full h-full md:px-10 px-5">
      <TitleHeader
        title="My Preferred Tech Stack"
        sub="These Skills I Bring to the Table"
      />
      <div className="tech-grid">
        {skills.map((skill) => (
          <div
            key={skill}
            className="card-border rounded-xl p-8 flex items-center justify-center min-h-32"
          >
            <p className="text-xl md:text-2xl font-semibold text-white-50">
              {skill}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TechStack;