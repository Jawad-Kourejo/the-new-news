
import { Link } from 'react-router'

const SubPageHeading = (props) => {
  return (
    <div className="max-w-dvw mt-5 py-7 px-5 xl:px-0  ">
    <div className="mb-2 flex justify-between items-center">
      <p className="text-2xl xl:text-4xl uppercase">{props.heading}</p>
      {
        props.link==""?
        "":
      <Link to={props.link} className="underline">See All</Link>
      }
    </div>
      <div className="h-[2px] w-full bg-black dark:bg-white"></div>
   </div>
  )
}

export default SubPageHeading