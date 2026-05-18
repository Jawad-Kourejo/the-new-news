import { Link } from "react-router";

const NotFound = () => {
  return (
    <div className="w-full h-full flex-1  flex justify-center items-center flex-col text-center">
      <p className="text-base lg:text-5xl">PAGE NOT FOUND</p>
      <p className="mt-4 mb-15 font-light ">
        Uh oh, we can't seem to find the page you're looking for. <br /> back to
        the previous page or see our <span className="font-semibold uppercase px-1 underline cursor-pointer">Help Center</span> for more
        Information
      </p>
      <div className="flex items-center gap-5">
        <Link
          className="px-6 py-2 font-medium rounded-full hover:bg-neutral-700 hover:text-white hover:dark:bg-neutral-200 hover:dark:text-black border"
          to={-1}
        >
          Back to page
        </Link>
        <Link
          className="px-6 py-2 font-medium rounded-full hover:bg-neutral-700 hover:text-white hover:dark:bg-neutral-200 hover:dark:text-black border"
          to={"/"}
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
