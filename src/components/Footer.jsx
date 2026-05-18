import {
  FaInstagram,
  FaLinkedinIn,
  FaDiscord,
  FaFacebook,
} from "react-icons/fa";
import { FaXTwitter, FaGithub, FaYoutube } from "react-icons/fa6";
import { Link, NavLink } from "react-router";
import DarkAndLightToggleTheme from "./DarkAndLightToggleTheme";


const Footer = () => {


  return (
    <div className=" bg-neutral-200 dark:bg-neutral-800">
      <hr className="opacity-20" />
      <div className="max-w-[1280px] mx-auto flex items-center pt-5 justify-center flex-col lg:flex-row lg:justify-between px-5 xl:px-0">
        <Link to={"/"} className="font-[Chomsky] text-3xl ">
          The New News
        </Link>
        <div className="gap-6 hidden md:flex">
          <NavLink to={"/world-news"}>World News</NavLink>
          <NavLink to={"/pollitics"}>Politics</NavLink>
          <NavLink to={"/business"}>Business</NavLink>
          <NavLink to={"/technology"}>Technology</NavLink>
          <NavLink to={"/health"}>Health</NavLink>
          <NavLink to={"/sports"}>Sports</NavLink>
          <NavLink to={"/culture"}>Culture</NavLink>
          <NavLink to={"/podcast"}>Podcast</NavLink>
        </div>
      </div>
      <hr className="my-4 opacity-20" />
      <div className="max-w-[1280px] mx-auto flex items-center justify-center pb-5  flex-col lg:flex-row lg:justify-between px-5 xl:px-0 gap-5">
        <div className="flex items-center gap-3">
          <div className="hidden lg:flex">
          <DarkAndLightToggleTheme />
          </div>
          <p className="text-center md:flex items-center justify-center">
            Copyright © 2026 - The News - All rights reserved 
            <div className="flex w-fit"> <span className="px-3 hidden md:flex">|</span>
            Designed by <span className="font-bold italic ps-1">  JAWAD HUSSAIN </span>
            </div>
          </p>
        </div>
        <div className="flex gap-4">
          <button>
            <FaLinkedinIn className="text-xl" />
          </button>
          <button>
            <FaInstagram className="text-xl" />
          </button>
          <button>
            <FaXTwitter className="text-xl" />
          </button>
          <button>
            <FaFacebook className="text-xl" />
          </button>
          <button>
            <FaGithub className="text-xl" />
          </button>
          <button>
            <FaDiscord className="text-xl" />
          </button>
          <button>
            <FaYoutube className="text-xl" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Footer;
