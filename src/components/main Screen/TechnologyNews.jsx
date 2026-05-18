import SubPageHeading from "./SubPageHeading";

const TechnologyNews = () => {
  return (
    <>
      <SubPageHeading heading="technology news" link="" />
      <div className="w-dvw xl:w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4  gap-4 px-5 xl:px-0">
        <Techcard />
        <Techcard />
        <Techcard />
        <div className="lg:hidden xl:block" >
        <Techcard />
        </div>
          
      </div>
    </>
  );
};

export default TechnologyNews;

const Techcard = () => {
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
