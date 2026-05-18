import SubPageHeading from "./SubPageHeading"

const WorldNews = () => {
  return (
    <>
     <SubPageHeading heading="world news" link=""/> 
     <div className="w-dvw xl:w-full h-fit grid grid-cols-1 xl:grid-cols-2 gap-5 mb-6 px-5 xl:px-0">
        <div className="w-full h-full xl:aspect-[10/8] bg-orange-900"></div>
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-1 ">
          <WorldNewsCard/>
          <WorldNewsCard/>
          <WorldNewsCard/>
          <WorldNewsCard/>
        </div>
      </div>
    </>
  )
}

export default WorldNews

const WorldNewsCard = () =>{
  return(
    <div className="flex gap-3 pb-2 xl:pb-0">
            <div className="w-[40%] md:w-[25%] aspect-[6/4] lg:aspect-square p-2">
              <img src="/images/img101.jpg" className="w-full h-full object-cover rounded-lg" alt="" />
            </div>
            <div className="flex-1 flex flex-col justify-center ">
              <p className="line-clamp-3">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nam maxime, ab commodi quas assumenda, maiores nobis temporibus aliquam pariatur, adipisci distinctio quasi illum.</p>
              <p className="text-sm opacity-50 mt-1">Monday, 26, November, 2022</p>
            </div>
          </div>
  )
}