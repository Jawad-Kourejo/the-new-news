import { Link } from "react-router";

const PageItem = () => {
  return (
    <Link to={"/post/123"} className="w-full cursor-pointer mb-2">
      <div className="w-full aspect-[16/7] sm:aspect-[16/6.5] md:aspect-[16/9] aspect-video">
        <img src="/images/img101.jpg" className="w-full h-full object-cover rounded" alt="" />
      </div>
      <div className="text-center mt-2">
        <p className={`mt-1 line-clamp-3 tex`}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti,
          veniam, expedita temporibus alias quia asperiores vel natus delectus
          corporis praesentium voluptas fugit accusamus facere dignissimos!
          Provident ipsum voluptates nisi dolores?
        </p>
        <p className="text-sm opacity-50">September 25, 2025s</p>
      </div>
    </Link>
  );
};

export default PageItem;
