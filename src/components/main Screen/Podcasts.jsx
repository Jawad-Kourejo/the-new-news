import SubPageHeading from "./SubPageHeading";

const Podcasts = () => {
  return (
    <>
      <SubPageHeading heading="Podcasts" link="" />

      <div className="w-dvw xl:w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 px-5 xl:px-0">
        <PodcastCard />
        <PodcastCard />
        <PodcastCard />
        <PodcastCard />
        <PodcastCard />
        <PodcastCard />
      </div>
    </>
  );
};

export default Podcasts;

const PodcastCard = () => {
  return (
    <div className="w-full flex gap-5 justify-between">
      <div className="w-[40%] md:w-[35%] xl:w-[35%] aspect-[3/4]">
        <img
          src="/images/img101.jpg"
          className="w-full h-full object-cover rounded"
          alt=""
        />
      </div>
      <div className="w-[55%] md:w-[60%] xl:w-[65%] flex justify-center flex-col">
        <p className="underline w-fit text-sm font-semibold">Technology</p>
        <p className="my-2 line-clamp-6 font-light text-sm lg:text-base">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. C met
          consectetur adipis icing elit. onsequatur, a aliquid officia
          asperiores inventore, maiores illum quibusdam assumenda, modi{" "}
        </p>
        <p className="opacity-50 text-sm">Sep 30, 2023</p>
      </div>
    </div>
  );
};
