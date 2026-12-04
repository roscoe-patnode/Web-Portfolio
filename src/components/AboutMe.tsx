function AboutMe() {
  return (
    <div className="mx-auto lg:w-5xl">
      <div className="sm:ml-auto max-w-md pl-10 sm:pl-0">
        <div className="font-familjen text-3xl text-subheader font-semibold">Initial Interest</div>
        <div className="font-inter pl-3">
          I took a Machine Learning class at CWU where I learned about models such a
          <span className="text-highlight font-semibold"> Multi-Layer Perceptron</span> (MLP) and
          <span className="text-highlight font-semibold"> Genetic Algorithms</span> (GA) and worked with a group to program and implement these models.
          I have also started to train machine learning models for coding tasks by developing a code base with 
          <span className="text-highlight font-semibold"> Docker</span> and providing a prompt to create, change, or fix part of the project.
          I then write a list of criteria the response should include an evaluate the quality of the response given by the model according to the criteria.
          I also compare the response of a model to the response of another model to see which one is better.
        </div>
      </div>
      <div className="max-w-md pl-10 sm:pl-0">
        <div className="font-familjen text-3xl text-subheader font-semibold">Formal Education</div>
        <div className="font-inter pl-3">
          At CWU there was also a Database Design class where I learned the basics of how to create and query a database but also best practices of how a database should be designed.
          But this was only the beginning of my interest in databases because for future projects for other classes I continued to use this knowledge to design databases in both
          <span className="text-highlight font-semibold"> SQL</span> and
          <span className="text-highlight font-semibold"> PostgreSQL</span> including a group project called
          <span className="italic font-semibold text-project"> EventConnect</span> that is described in more detail below.
        </div>
      </div>
      <div className="sm:ml-auto max-w-md pl-10 sm:pl-0">
        <div className="font-familjen text-3xl text-subheader font-semibold">Field Experience</div>
        <div className="font-inter pl-3">
          My first experience with data science was with a Data Mining class where I learned how to clean and preprocess large datasets using Python with the
          <span className="text-highlight font-semibold"> NumPy</span> and
          <span className="text-highlight font-semibold"> pandas</span> libraries and then continued with a Computational Statistics class where I learned how to use <span className="text-highlight font-semibold">R</span> along with some statistic principles.
          In this class I worked with a team of about 10 other students to develop an R package that we called
          <span className="italic font-semibold text-project"> Cause and Effect Probability</span> (CEP) that uses C++ to speedup calculations and is discussed further below.
        </div>
      </div>
    </div>
  );
}

export default AboutMe;