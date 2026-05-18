
import { Link } from 'react-router';

const Disclaimer = ({setup}) => {
  return (
    <Link className="w-full h-screen bg-black text-white flex flex-col text-center justify-center items-center px-3 cursor-default">
          <div className="w-[95%] md:w-[70%] flex flex-col gap-3">
            <p className="text-xl md:text-4xl uppercase underline">Disclaimer</p>
            <p className='text-xs font-light md:text-base'>
              This website is created only for a UI/UX and frontend design
              project. It is not a real news website, company, or official
              platform.{" "}
              <span className="underline italic">
                All news articles, headlines, and content shown on this website
                are AI-generated and are used only for demonstration and design
                purposes. Please do not consider any news or information on this
                website as real, factual, or reliable.
              </span>{" "}
              The images used on this website are randomly selected from
              different sources for visual presentation only. They may not
              relate to the news content shown. Before reacting emotionally,
              making assumptions, sharing the content, or taking any action
              based on the information displayed here, please remember that this
              project is purely fictional and created only for educational and
              creative purposes.
            </p>

            <p>Thank you for your understanding.</p>
            <button
              onClick={() => {
                setup(false);
              }}
              className="px-10 py-3 rounded-full hover:bg-white hover:text-black border w-fit mx-auto mt-10 cursor-pointer"
            >
              Go to Website
            </button>
          </div>
        </Link>
  )
}

export default Disclaimer