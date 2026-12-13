import { services } from "../constants";
import TitleHeader from "../Components/TitleHeader";

const ExperienceSection = () => (
  <section id="services" className="flex-center md:mt-40 mt-20 section-padding">
    <div className="w-full h-full md:px-20 px-5">
      <TitleHeader
        title="What I Can Build For You"
        sub="Services"
      />
      <div className="mt-16 grid-3-cols">
        {services.map(({ title, description }) => (
          <article
            key={title}
            className="card-border rounded-xl p-8 flex flex-col gap-4"
          >
            <h2 className="text-white text-2xl font-semibold">{title}</h2>
            <p className="text-white-50 text-lg">{description}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default ExperienceSection;
