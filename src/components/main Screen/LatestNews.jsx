import SubPageHeading from "./SubPageHeading";

const LatestNews = () => {
  return (
    <>
      <SubPageHeading heading="latest news" link="" />
      <div className="w-dvw xl:w-full h-fit grid grid-cols-1 xl:grid-cols-2 gap-5 mb-6 px-5 xl:px-0">
        <div className=" w-full h-full bg-orange-600 rounded-lg aspect-[16/10] md:aspect-[16/7] xl:aspect-auto"></div>
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-1 gap-5">
          <LatestSideCard />
          <LatestSideCard />
          <LatestSideCard />
          <LatestSideCard />
        </div>
      </div>
      <div className="w-dvw xl:w-full grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-4 px-5 xl:px-0">
        <LatestBottomCard />
        <LatestBottomCard />
        <LatestBottomCard />
        <LatestBottomCard />
      </div>
    </>
  );
};

export default LatestNews;

const LatestBottomCard = () => {
  return (
    <div>
      <div className="w-full aspect-video">
        <img
          src="/images/img101.jpg"
          alt="IMG"
          className="w-full h-full object-cover rounded-lg"
        />
      </div>
      <div>
        <p className="text-sm opacity-50 mt-2 mb-1">Health - Sep 10, 2022</p>
        <p className="line-clamp-3">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta
          facilis dolores non, ab beatae quae possimus repellat eum doloribus,
          quaerat unde tempore natus. Exercitationem obcaecati distinctio quos
          perspiciatis unde! Consequatur!
        </p>
      </div>
    </div>
  );
};

const LatestSideCard = () => {
  return (
    <div className="flex gap-3 pb-2 xl:pb-0">
      
      <div className="flex-1 flex flex-col justify-center xl:items-end xl:text-right order-2 xl:order-1">
        <p className="line-clamp-3">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nam maxime,
          ab commodi quas assumenda, maiores nobis temporibus aliquam pariatur,
          adipisci distinctio quasi illum.
        </p>
        <p className="text-sm opacity-50 mt-1">Monday, 26, November, 2022</p>
      </div>
      <div className="w-[40%] md:w-[25%] aspect-[6/4] lg:aspect-[9/8] p-2 order-1 xl:order-2">
        <img
          src="/images/img101.jpg"
          className="w-full h-full object-cover rounded-lg"
          alt=""
        />
      </div>
    </div>
  );
};
