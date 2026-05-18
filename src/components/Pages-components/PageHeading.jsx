import { Link } from "react-router";

const PageHeading = (props) => {
  return (
    <>
      <div className="flex items-center justify-center gap-4  px-6 xl:px-0">

        <Link className="font-light mb-3 text-xl capitalize">{props.page}</Link>
        </div>
      <div className="w-full h-[3px] bg-black/30 dark:bg-white/30 mb-4 xl:px-0"></div>
    </>
  );
};

export default PageHeading;
