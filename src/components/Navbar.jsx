import { SiLeetcode } from "react-icons/si";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { NAVBAR } from "../constants";

const ICON_MAP = {
  linkedin: FaLinkedin,
  github: FaGithub,
  leetcode: SiLeetcode,
  instagram: FaInstagram,
};

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between py-6">
      <div className="flex flex-shrink-0 items-center">
        <a href="/" aria-label="Home">
          <img
            src={NAVBAR.logo}
            className="mx-2"
            width={50}
            height={33}
            alt={NAVBAR.logoAlt}
          />
        </a>
      </div>
      <div className="m-8 flex items-center justify-center gap-4 text-2xl">
        {NAVBAR.socials.map((social) => {
          const IconComponent = ICON_MAP[social.icon];
          if (!IconComponent) return null;
          return (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              className="text-white hover:text-gray-500 transition-colors duration-300 transform hover:scale-110"
            >
              <IconComponent />
            </a>
          );
        })}
      </div>
    </nav>
  );
};

export default Navbar;
