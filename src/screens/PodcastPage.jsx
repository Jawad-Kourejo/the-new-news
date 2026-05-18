
import { useEffect, useState } from "react"
import PageHeading from "../components/Pages-components/PageHeading"


const PodcastPage = () => {


useEffect(() => {
    document.title = "Podcasts | The New News";
  }, []);


  const [items, setItems] = useState(4)
  return (
    <div className="h-full">
      <PageHeading page="Podcasts" itemsCount={setItems} current={items}/>
      <div className={`grid grid-cols-${items} gap-5`}>


      </div>
    </div>
  ) 
}

export default PodcastPage