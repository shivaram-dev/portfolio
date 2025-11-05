import pcImg from "../assets/pc.svg";
import Navbar from "./Navbar";

const Hero = () => {
  return (
    <>
      <Navbar />

      <section className="relative flex flex-col md:flex-row md:items-center md:justify-between">
        <div className="top-blurred-circle xs:w-[200px] xs:h-[200px] from-effect1/50 to-effect1/30 xs:blur-[70px] xs:-top-35 absolute -top-30 left-5 z-[-1] h-[175px] w-[175px] rounded-full bg-radial-[at_50%_50%] blur-[50px] sm:-top-50 sm:left-9 sm:h-[300px] sm:w-[300px] sm:blur-[90px] md:-top-65 md:left-12 md:h-[400px] md:w-[400px] md:blur-[110px] lg:-top-90 lg:left-15 lg:h-[500px] lg:w-[500px] lg:blur-[130px]"></div>

        <div className="right-blurred-circle xs:w-[200px] xs:h-[200px] from-effect2/50 to-effect2/30 xs:blur-[70px] 2xs:-right-10 xs:-bottom-25 xs:-right-10 absolute -right-8 -bottom-20 z-[-1] h-[175px] w-[175px] rounded-full bg-radial-[at_50%_50%] blur-[50px] sm:-right-25 sm:-bottom-33 sm:h-[300px] sm:w-[300px] sm:blur-[90px] md:-right-30 md:-bottom-40 md:h-[400px] md:w-[400px] md:blur-[110px] lg:-right-40 lg:-bottom-60 lg:h-[500px] lg:w-[500px] lg:blur-[130px]"></div>

        <div className="">
          <h1 className="font-family-primary 3xs:text-center 2xs:text-5xl xs:text-[3.45rem] 2md:text-5xl mx-5 my-5 text-left text-[2.5rem] font-bold text-white sm:mx-10 sm:mt-3 sm:text-6xl md:my-15 md:ml-15 md:text-left md:text-[3.4rem] lg:mx-20 lg:my-20 lg:mr-0 lg:text-6xl xl:text-7xl">
            Hello, I'm Shiva Ram{" "}
            <span className="whitespace-nowrap">
              Prasad&nbsp;
              <img
                className="inline-block h-10 w-auto md:h-15 xl:h-20"
                src="https://raw.githubusercontent.com/iampavangandhi/iampavangandhi/master/gifs/Hi.gif"
              />
            </span>
          </h1>
          <p className="3xs:text-center 2xs:text-[22px] text-secondary mx-5 my-5 text-[18px] sm:mx-10 md:mx-15 md:mt-5 md:mb-10 md:text-left lg:mx-20 lg:my-10">
            Web Developer
          </p>
        </div>
        <img
          className="2xs:h-80 xs:h-90 2md:h-100 mx-5 my-5 block h-70 w-auto sm:mx-10 sm:mt-0 sm:h-100 md:my-10 md:mr-10 md:ml-0 md:h-90 md:self-center lg:mx-20 lg:h-110 lg:self-start xl:h-120"
          src={pcImg}
          alt="PC"
        />
      </section>
    </>
  );
};

export default Hero;
