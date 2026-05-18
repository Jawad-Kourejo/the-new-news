import { Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import MainScreen from "./screens/MainScreen";
import BusinessPage from "./screens/BusinessPage";
import CulturePage from "./screens/CulturePage";
import WorldNewsPage from "./screens/WorldNewsPage";
import TechnollogyPage from "./screens/TechnologyPage";
import SportPage from "./screens/SportPage";
import PoliticsPage from "./screens/PoliticsPage";
import PodcastPage from "./screens/PodcastPage";
import HealthPage from "./screens/HealthPage";
import SINGLEPOSTVIEW from "./components/Pages-components/SINGLEPOSTVIEW";
import NotFound from "./NotFound";
import SearchPage from "./screens/SearchPage";
import { useState } from "react";
import Disclaimer from "./components/Disclaimer";

const App = () => {





  const [popupOpen, setPopupOpen] = useState(true);
  return (
    <>
      {popupOpen == true ? (
        <Disclaimer setup={setPopupOpen}/>
      ) : (
      

      <div
        className="w-full h-screen flex flex-col relative overflow-y-scroll">
        <Navbar />
        <div className="w-dvw xl:w-[1280px] mx-auto py-10 ">
          <Routes>
            <Route path="/" element={<MainScreen />} />
            <Route path="/search/:search" element={<SearchPage />} />
            <Route path="/business" element={<BusinessPage />} />
            <Route path="/culture" element={<CulturePage />} />
            <Route path="/health" element={<HealthPage />} />
            <Route path="/podcast" element={<PodcastPage />} />
            <Route path="/pollitics" element={<PoliticsPage />} />
            <Route path="/sports" element={<SportPage />} />
            <Route path="/technology" element={<TechnollogyPage />} />
            <Route path="/world-news" element={<WorldNewsPage />} />
            <Route path="/post/:id" element={<SINGLEPOSTVIEW />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        <Footer />
      </div>

      )}
    </>
  );
};

export default App;

