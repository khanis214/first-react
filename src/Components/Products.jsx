import { useContext, useEffect, useRef, useState } from "react";
import "../Css/Products.css";

import { TDMBOptions } from "./Options";
function Products() {
  const scrollRef = useRef(null);
  const [latestData, setLatestData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const leftScroll = 340;
  const options = useContext(TDMBOptions);

  async function fetchLatestData() {
    try {
      setIsLoading(true);
      const request = await fetch(
        `https://api.themoviedb.org/3/person/popular`,
        options,
      );
      if (!request.ok) throw new error("Faild to Fetch Data!");
      const requestjson = await request.json();
      setLatestData(requestjson);
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  }

  console.log(latestData);

  useEffect(() => {
    fetchLatestData();
  }, []);

  return (
    <section className="products padding">
      <div className="products-items">
        <div className="products-header">
          <div className="badge">
            <p>Stock</p>
          </div>
          <div className="products-desc-box">
            <h2 className="titles">FEATURED MOVIES</h2>
            <p className="products-dark-font">
              DISCOVER MOVIES WORTH WATCHING.
            </p>
          </div>
        </div>
        <div>
          <button className="btn btn-green">SEE ALL</button>
        </div>
      </div>
      <div className="products-cards-continer">
        <div ref={scrollRef} className="products-cards">
          {isLoading ? (
            <h1>Loading</h1>
          ) : latestData ? (
            latestData.results.map((value, index) => {
              return (
                <div className="products-card">
                  <div className="products-card-img">
                    <img
                      src={
                        "https://image.tmdb.org/t/p/w500" +
                        value.known_for[0].poster_path
                      }
                      alt=""
                    />
                    <div className="products-card-text">
                      <div className="products-card-header">
                        <div>
                          <h3>{value.original_name}</h3>
                        </div>
                        <div className="rating">
                          <p>⭐{value.vote_average}</p>
                        </div>
                      </div>
                      <div className="products-card-dsec">
                        <label>Desc:</label>
                        <p className="description-card desc">
                          {value.known_for[0].overview}
                        </p>
                      </div>
                      <div>
                        <div className="products-cards-footer">
                          <h4>{value.known_for[0].media_type}</h4>
                          <div className="badge desc">
                            <p>{value.name}</p>
                          </div>
                        </div>
                      </div>
                      <div className="products-card-button">
                        <button className="btn-products btn-green">
                          Add to Favorite
                        </button>
                      </div>
                    </div>
                    <div className="products-card-overlay"></div>
                  </div>
                </div>
              );
            })
          ) : (
            <h1>Opps something happened wrong</h1>
          )}

          <div className="produtcs-button aling-items-to-center">
            <button
              className="products-cards-btn"
              onClick={() => {
                scrollRef.current.scrollLeft -= leftScroll;
                console.log("clicked");
              }}
            >
              L
            </button>
            <button
              className="products-cards-btn"
              onClick={() => {
                scrollRef.current.scrollLeft += leftScroll;
                console.log("clicked");
              }}
            >
              R
            </button>
          </div>
          <div className="products-card-button-overlay"></div>
        </div>
      </div>
    </section>
  );
}

export default Products;
