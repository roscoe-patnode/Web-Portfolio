import { SKILLS } from "../Constants";

function Skills() {
  return(
    <div>
      {SKILLS.map((group) => (
        <section key={group.title} className="mx-auto py-6 max-w-xl">
          <div className="flex justify-center font-familjen text-4xl text-header font-semibold">
            {group.title}
          </div>
          {/* <hr className="bg-hover-btnbg rounded-sm w-full h-0.75 border-0 place-self-center mt-1 mb-4"></hr> */}
          <hr className="bg-header rounded-sm w-full h-0.5 border-0 place-self-center mb-4 mt-2"></hr>
          <ul className="flex flex-wrap justify-center gap-2">
            {group.skills.map((skill) => (
              <li key = {skill} className="rounded-full bg-project text-white text-sm px-4 py-1 font-bold font-almarai">
                {skill}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export default Skills;