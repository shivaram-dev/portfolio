import html from "../assets/skills/html.svg";
import css from "../assets/skills/css.svg";
import tailwind from "../assets/skills/tailwind.svg";
import javascript from "../assets/skills/javascript.svg";
import typescript from "../assets/skills/typescript.svg";
import react from "../assets/skills/react.svg";
import reactRouter from "../assets/skills/react-router.svg";
import redux from "../assets/skills/redux.svg";
import nodejs from "../assets/skills/nodejs.svg";
import express from "../assets/skills/express.svg";
import mongodb from "../assets/skills/mongodb.svg";
import mongoose from "../assets/skills/mongoose.svg";
import postgres from "../assets/skills/postgreSQL.svg";
import python from "../assets/skills/python.svg";
import next from "../assets/skills/nextjs-fill.svg";
import git from "../assets/skills/git.svg";
import vite from "../assets/skills/vite.svg";
import figma from "../assets/skills/figma.svg";

const Skills = () => {
  return (
    <section
      id="skills"
      className="mb-10 flex flex-col items-center justify-center text-center"
    >
      <h2 className="font-family-primary text-secondary my-5 text-center text-4xl font-bold md:my-15 lg:my-20">
        Skills
      </h2>
      <div className="2lg:grid-cols-[1fr_1fr_1fr] grid grid-cols-[1fr] gap-x-5 gap-y-5 px-5 text-white sm:grid sm:px-10 md:grid-cols-[1fr_1fr] md:px-15 lg:px-20 xl:grid-cols-[1fr_1fr_1fr_1fr]">
        <div className="font-family-primary -from-30% bg-button flex h-25 w-80 items-center justify-evenly rounded-xl text-[24px]">
          <img className="h-10 w-auto" src={html} alt="html" />
          HTML5
        </div>
        <div className="font-family-primary -from-30% bg-button flex h-25 w-80 items-center justify-evenly rounded-xl text-[24px]">
          <img className="h-10 w-auto" src={css} alt="css" />
          CSS3
        </div>
        <div className="font-family-primary -from-30% bg-button flex h-25 w-80 items-center justify-evenly rounded-xl text-[24px]">
          <img className="h-10 w-auto" src={tailwind} alt="tailwind" />
          Tailwind CSS
        </div>
        <div className="font-family-primary -from-30% bg-button flex h-25 w-80 items-center justify-evenly rounded-xl text-[24px]">
          <img className="h-10 w-auto" src={javascript} alt="javascript" />
          Javascript
        </div>
        <div className="font-family-primary -from-30% bg-button flex h-25 w-80 items-center justify-evenly rounded-xl text-[24px]">
          <img className="h-10 w-auto" src={typescript} alt="typescript" />
          Typescript
        </div>
        <div className="font-family-primary -from-30% bg-button flex h-25 w-80 items-center justify-evenly rounded-xl text-[24px]">
          <img className="h-10 w-auto" src={react} alt="react" />
          React
        </div>
        <div className="font-family-primary -from-30% bg-button flex h-25 w-80 items-center justify-evenly rounded-xl text-[24px]">
          <img className="h-10 w-auto" src={reactRouter} alt="react-router" />
          React-Router-Dom
        </div>
        <div className="font-family-primary -from-30% bg-button flex h-25 w-80 items-center justify-evenly rounded-xl text-[24px]">
          <img className="h-10 w-auto" src={redux} alt="redux" />
          Redux
        </div>
        <div className="font-family-primary -from-30% bg-button flex h-25 w-80 items-center justify-evenly rounded-xl text-[24px]">
          <img className="h-10 w-auto" src={nodejs} alt="nodejs" />
          Nodejs
        </div>
        <div className="font-family-primary -from-30% bg-button flex h-25 w-80 items-center justify-evenly rounded-xl text-[24px]">
          <img className="h-10 w-auto" src={express} alt="express" />
          Express
        </div>
        <div className="font-family-primary -from-30% bg-button flex h-25 w-80 items-center justify-evenly rounded-xl text-[24px]">
          <img className="h-10 w-auto" src={mongodb} alt="mongoDB" />
          MongoDB
        </div>
        <div className="font-family-primary -from-30% bg-button flex h-25 w-80 items-center justify-evenly rounded-xl text-[24px]">
          <img className="h-10 w-auto" src={mongoose} alt="mongoose" />
          Mongoose
        </div>
        <div className="font-family-primary -from-30% bg-button flex h-25 w-80 items-center justify-evenly rounded-xl text-[24px]">
          <img className="h-10 w-auto" src={postgres} alt="postgreSQL" />
          PostgreSQL
        </div>
        <div className="font-family-primary -from-30% bg-button flex h-25 w-80 items-center justify-evenly rounded-xl text-[24px]">
          <img className="h-10 w-auto" src={python} alt="python" />
          Python
        </div>
        <div className="font-family-primary -from-30% bg-button flex h-25 w-80 items-center justify-evenly rounded-xl text-[24px]">
          <img className="h-10 w-auto" src={next} alt="next" />
          Next js
        </div>
        <div className="font-family-primary -from-30% bg-button flex h-25 w-80 items-center justify-evenly rounded-xl text-[24px]">
          <img className="h-10 w-auto" src={git} alt="git" />
          Git
        </div>
        <div className="font-family-primary -from-30% bg-button flex h-25 w-80 items-center justify-evenly rounded-xl text-[24px]">
          <img className="h-10 w-auto" src={vite} alt="vite" />
          Vite
        </div>
        <div className="font-family-primary -from-30% bg-button flex h-25 w-80 items-center justify-evenly rounded-xl text-[24px]">
          <img className="h-10 w-auto" src={figma} alt="figma" />
          Figma
        </div>
      </div>
    </section>
  );
};

export default Skills;
