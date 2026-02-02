import Image from "next/image";

const Footer = () => {
  return (
    <footer className="footer p-10">
      <div className="flex flex-col items-center justify-center gap-7">
        <h1 className="title">Celestia</h1>
        <p className="subtitle">
          A digital astronomy observatory built for exploration and
          understanding.
        </p>
        <Image
          src={"/assets/logo.png"}
          alt={"celestia"}
          width={100}
          height={100}
        />
        <p className="muted uppercase">
          &copy; {new Date().getFullYear()} Fahry | celestia
        </p>
      </div>
    </footer>
  );
};

export default Footer;
