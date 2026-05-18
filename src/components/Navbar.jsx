import { IoMenuSharp } from "react-icons/io5";
import { IoMdClose } from "react-icons/io";
import { IoSearch } from "react-icons/io5";

import { useEffect, useState } from "react";
import { TbWorld } from "react-icons/tb";
import { Link, NavLink } from "react-router";

import "../App.css";
import DarkAndLightToggleTheme from "./DarkAndLightToggleTheme";

const Navbar = () => {
  const [OpenDrawer, setOpenDrawer] = useState(true);

  const OpenDrawerHandle = () => {
    setOpenDrawer(!OpenDrawer);
  };

  return (
    <>
      <DateAndTime />
      <div className=" bg-white dark:bg-neutral-900 sticky top-0 left-0 z-[100000]">
        <div className="xl:w-[1280px] w-full xl:px-0 px-5 mx-auto flex justify-between py-2">
          <div className="w-[10%] flex items-center  md:hidden">
            <button
              className="cursor-pointer z-[1000000]"
              onClick={() => OpenDrawerHandle()}
            >
              <IoMenuSharp className="text-2xl" />
            </button>
          </div>

          <Link
            to={"/"}
            className="font-[Chomsky] text-3xl md:text-5xl text-center flex-1"
          >
            The New News
          </Link>

          <div className="w-[10%] flex justify-end items-center gap-4 md:hidden">
            <IoSearch className="text-2xl" />
          </div>
        </div>
        <hr className="opacity-20" />
        <div className="xl:w-[1280px] mx-auto py-2 items-center justify-center lg:justify-between px-5 hidden md:flex">
          <div className="flex gap-4">
            <NavLink to={"/world-news"}>World News</NavLink>
            <NavLink to={"/pollitics"}>Politics</NavLink>
            <NavLink to={"/business"}>Business</NavLink>
            <NavLink to={"/technology"}>Technology</NavLink>
            <NavLink to={"/health"}>Health</NavLink>
            <NavLink to={"/sports"}>Sports</NavLink>
            <NavLink to={"/culture"}>Culture</NavLink>
            <NavLink to={"/podcast"}>Podcast</NavLink>
          </div>
          <div className="items-center gap-4 hidden lg:flex">
            <p>Search</p>
            <p>| </p>
            <DarkAndLightToggleTheme />
          </div>
        </div>
        <hr className="opacity-20" />
      </div>
      <DrawerBox toggler={OpenDrawerHandle} currentStatus={OpenDrawer} />
    </>
  );
};

export default Navbar;

const DateAndTime = () => {
  const [dateTime, setDateTime] = useState(new Date());

  const DATE = dateTime.getDate();
  const MONTH = dateTime.toLocaleString("en-US", { month: "long" });
  const YEAR = dateTime.getFullYear();
  const dayStr = dateTime.toLocaleDateString("en-US", { weekday: "long" });

  const hour = dateTime.getHours();
  const minute = dateTime.getMinutes();
  const second = dateTime.getSeconds();

  useEffect(() => {
    const timer = setInterval(() => setDateTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full pt-2 z-50">
      <hr className="opacity-20" />
      <div
        className="xl:w-[1280px] w-full xl:px- px-5 mx-auto bg-olive-200 dark:bg-neutral-900 
        flex justify-between items-center py-1 text-sm md:text-base"
      >
        <div className="flex items-center">
          <TbWorld className="inline mr-2" />
          {dayStr}, {MONTH} {DATE}, {YEAR}
        </div>

        <div className="flex items-center gap-5">
          {hour % 12 < 10 ? "0" : ""}
          {hour % 12} : {minute < 10 ? "0" : ""}
          {minute} : {second < 10 ? "0" : ""}
          {second} | {hour < 13 ? "AM" : "PM"}
        </div>
      </div>
      <hr className="opacity-20" />
    </div>
  );
};
const DrawerBox = ({ toggler, currentStatus }) => {
  return (
    <div
      className={`w-[400px] h-[100vh] bg-white  border-r border-r-black/20 
    dark:border-r-white/20 dark:bg-neutral-800 z-[100000000] fixed top-0 
    left-[0] ${currentStatus ? "hidden" : "block"} px-5 py-10 flex flex-col justify-between my-shadow`}
    >
      <div>
        <div className="flex justify-between items-center">
          <Link to={"/"} className="font-[Chomsky] text-4xl flex-1">
            The New News
          </Link>
          <IoMdClose
            className="text-3xl me-2 cursor-pointer"
            onClick={() => {
              toggler();
            }}
          />
        </div>
        <hr className="my-4 opacity-25" />
        <div className="flex flex-col gap-3">
          <Link
            onClick={() => {
              toggler();
            }}
            to={"/"}
          >
            Home
          </Link>{" "}
          <hr className="opacity-20" />
          <Link
            onClick={() => {
              toggler();
            }}
            to={"/world-news"}
          >
            World News
          </Link>{" "}
          <hr className="opacity-20" />
          <Link
            onClick={() => {
              toggler();
            }}
            to={"/pollitics"}
          >
            Politics
          </Link>{" "}
          <hr className="opacity-20" />
          <Link
            onClick={() => {
              toggler();
            }}
            to={"/business"}
          >
            Business
          </Link>{" "}
          <hr className="opacity-20" />
          <Link
            onClick={() => {
              toggler();
            }}
            to={"/technology"}
          >
            Technology
          </Link>{" "}
          <hr className="opacity-20" />
          <Link
            onClick={() => {
              toggler();
            }}
            to={"/health"}
          >
            Health
          </Link>{" "}
          <hr className="opacity-20" />
          <Link
            onClick={() => {
              toggler();
            }}
            to={"/sports"}
          >
            Sports
          </Link>{" "}
          <hr className="opacity-20" />
          <Link
            onClick={() => {
              toggler();
            }}
            to={"/culture"}
          >
            Culture
          </Link>{" "}
          <hr className="opacity-20" />
          <Link
            onClick={() => {
              toggler();
            }}
            to={"/podcast"}
          >
            Podcast
          </Link>
          <hr className="opacity-20" />
        </div>
      </div>
      <div className="p-2 px-3 border rounded-full flex items-center gap-3 w-fit">
        Theme : <DarkAndLightToggleTheme />
      </div>
    </div>
  );
};
