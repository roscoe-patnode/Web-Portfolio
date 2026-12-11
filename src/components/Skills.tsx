import { SKILLS } from "../Constants";

function Skills() {
  return(
    <section id="skills" aria-labelledby="skills-heading">
      <h2
        id="skills-heading"
        className="text-center text-2xl font-bold tracking-wide text-header"
      >
        Skills
      </h2>
      <span className="mx-auto mt-2 mb-10 block h-1 w-24 rounded bg-hover-btnbg" />
      <div className="flex flex-wrap justify-center gap-x-10 gap-y-8">
        {SKILLS.map((group) => (
          <section key={group.title} className="w-full md:w-[calc(50%-1.25rem)] lg:w-[calc(33.333%-1.667rem)]">
            <div className="flex justify-center font-familjen text-xl text-header font-semibold">
              {group.title}
            </div>
            <hr className="bg-highlight rounded-sm w-full h-0.5 border-0 place-self-center mb-4 mt-2"></hr>
            <ul className="flex flex-wrap justify-center gap-2">
              {group.skills.map((skill) => (
                <li key = {skill} className="rounded-full bg-violet-700 text-white text-sm px-4 py-1 font-bold font-almarai">
                  {skill}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}

export default Skills;