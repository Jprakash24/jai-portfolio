import TitleHeader from "../Components/TitleHeader";
import { reasonsToWorkWithMe } from "../constants";

const Testimonials = () => {
  return (
    <section id="testimonials" className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="Why Work With Me"
          sub="What You Can Expect"
        />
        <div className="grid-3-cols mt-16">
          {reasonsToWorkWithMe.map(({ title, description }) => (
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
};

export default Testimonials;