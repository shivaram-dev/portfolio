import instagram from "../assets/contact/instagram.svg";
import linkedin from "../assets/contact/linkedin-fill.svg";
import twitter from "../assets/contact/twitter-filled.svg";
import mail from "../assets/contact/mail.png";

const Contact = () => {
  return (
    <section
      id="contact"
      className="mx-auto my-10 h-65 w-[200px] rounded-3xl bg-linear-120 from-[#5151C6] to-[#85CFCF] text-center sm:w-[400px] md:w-[600px] lg:w-[800px]"
    >
      <h3 className="font-family-primary pt-8 pb-5 text-center text-4xl font-bold text-white">
        CONTACT ME
      </h3>
      <div className="mx-auto flex items-center justify-center gap-10">
        <a href="https://www.instagram.com/shivaram.dev/" target="_blank">
          <img className="h-10 w-auto" src={instagram} alt="instagram" />
        </a>
        <a href="https://www.linkedin.com/in/shivaram-dev/" target="_blank">
          <img className="h-13 w-auto" src={linkedin} alt="linkedin" />
        </a>
        <a href="https://x.com/shivaram_dev" target="_blank">
          <img className="h-12 w-auto" src={twitter} alt="twitter" />
        </a>
      </div>
      <a
        className="font-family-primary mx-auto mt-7 flex h-15 w-50 items-center justify-center gap-4 rounded-4xl bg-black text-white"
        href="mailto:shivarambairu.2002@gmail.com"
      >
        <img className="h-7 w-auto" src={mail} alt="mail" />
        Send mail
      </a>
    </section>
  );
};

export default Contact;
