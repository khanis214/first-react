import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Catagory from "./Components/Catagory";
import Products from "./Components/Products";
import Why from "./Components/Why";
import CatgTwo from "./Components/Catagories-two";
import Everything from "./Components/Everything";
import SeeAll from "./Components/SeeAll";

import Favorites from "./Components/favorites";
import Example from "./Components/FavoriteContext";
import Fetch from "./Components/fetching";
import SeeAllDetials from "./Components/SeeAllDeaile";
import GetOptions from "./Components/Options";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

function App() {
  return (
    <SeeAllDetials>
      <Example>
        <GetOptions>
          <BrowserRouter basename="/first-react">
            <Navbar />
            <Routes>
              <Route
                path="/"
                element={
                  <>
                    <Hero />
                    <Products />
                    <Why />
                    <Catagory />
                    <Everything />
                  </>
                }
              />
              <Route path="/:id" element={<CatgTwo />} />
              <Route path="/seeAll" element={<SeeAll />} />
              <Route path="/favorites" element={<Favorites />}></Route>
              <Route path="/example" element={<Fetch />}></Route>
              <Route path="/Categoris" element={<Hero />}></Route>
              <Route path="/About" element={<Why />}></Route>
            </Routes>
          </BrowserRouter>
        </GetOptions>
      </Example>
    </SeeAllDetials>
  );
}

export default App;
