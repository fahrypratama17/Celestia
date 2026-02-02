import Image from "next/image";
import Link from "next/link";

interface buttonProp {
  text: string;
  icon: string;
  className: string;
}

const Button = ({ text, icon, className }: buttonProp) => {
  return (
    <Link href={"/"} className="group">
      <p className={className}>
        {text}
        <Image
          src={icon}
          alt={"rocket"}
          width={30}
          height={30}
          className="button-animation"
        />
      </p>
    </Link>
  );
};

export default Button;
