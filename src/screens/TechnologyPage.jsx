
import { useEffect } from "react";
import PageHeading from "../components/Pages-components/PageHeading"
import PageItem from "../components/Pages-components/PageItem"


const TechnologyPage = () => {


useEffect(() => {
    document.title = "Technology | The New News";
  }, []);

  return (
    <div>
      <div className="w-full px-5 xl:px-0">
      <PageHeading page="Technology news"/>
      </div>
      <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 px-5`}>

      <PageItem data={""}/>
      <PageItem data={""}/>
      <PageItem data={""}/>
      <PageItem data={""}/>
      <PageItem data={""}/>
      <PageItem data={""}/> 
      <PageItem data={""}/>
      <PageItem data={""}/>
      <PageItem data={""}/>
      <PageItem data={""}/>
      <PageItem data={""}/>
      <PageItem data={""}/>
      <PageItem data={""}/>
      </div>
    </div>
  )
}

export default TechnologyPage

