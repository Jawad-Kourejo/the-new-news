import { Link } from "react-router";
import LatestNews from "../components/main Screen/LatestNews"
import TechnologyNews from "../components/main Screen/TechnologyNews";
import WorldNews from "../components/main Screen/WorldNews";
import Podcasts from "../components/main Screen/Podcasts";
import { useEffect } from "react";

const MainScreen = () => {
  
    useEffect(() => {
      document.title = "The New News";
    }, []);

  return (
    <>
      <div className="w-dvw xl:w-full grid md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 grid-rows-1 gap-4 mb-5 mt-5 px-5 overflow-hidden">
        <div><TopShortStories /></div>
        <div className="hidden lg:block"><TopShortStories /></div>
        <div className="hidden xl:block"><TopShortStories /></div>
      </div>

      {/* VIDEO */}
      <div className="w-dvw xl:w-full px-5 xl:px-0">
        <div className="w-full xl:px-10 aspect-[6/4] lg:aspect-[16/8] mb-5 bg-white/20 rounded-lg"></div>
        <div className="w-full">
          <div className="flex justify-between items-center mb-3">
            <div className="flex flex-col xl:flex-row gap-3 text-sm items-center">
              <div className="flex gap-3">

              <button className="py-1 px-4 border rounded-full ">
                Culture
              </button>
              <button className="py-1 px-4 border rounded-full ">
                New York, USA
              </button>
              </div>
              <div>Monday, 24 September, 2026</div>
            </div>
            <Link className="underline text-sm">Check News</Link>
          </div>
          <div className="text-base lg:text-lg lg:font-semibold xl:text-2xl line-clamp-3 ">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus
            optio laudantium pariatur necess itatibus. Dolorem, sint. sit amet consectetur adipisicing elit. Accusamus
            optio laudantium pariatur necess itsit amet consectetur adipisicing elit. Accusamus
            optio laudantium pariatur necess itsit amet consectetur adipisicing elit. Accusamus
            optio laudantium pariatur necess it
          </div>
        </div>
      </div>

      <LatestNews />
      <WorldNews />
      <TechnologyNews />
      <Podcasts />

    </>
  );
};

export default MainScreen;

const TopShortStories = () => {
  return (
    <div className="flex">
      <div className="flex items-center w-[25%] aspect-[16/6] lg:w-[30%] lg:aspect-[16/8] xl:w-[20%] xl:aspect-square xl:me-4">
        <div className="w-[90%] h-[100%] bg-white rounded-md xl:w-[100%] xl:h-[100%]"></div>
      </div>
      <div className="flex-1 flex flex-col justify-center">
      <p className="line-clamp-2 text-sm">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus optio laudantium pariatur necess itatibus. Dolorem, sint. sit amet consectetur adipisicing elit. Accusamus optio laudantium pariatur necess itsit amet consectetur adipisicing elit. Accusamus optio laudantium pariatur necess itsit amet
        </p>
      <p className="text-sm opacity-50">
        24 September, 2026
        </p>
        </div>
    </div>
  );
};
