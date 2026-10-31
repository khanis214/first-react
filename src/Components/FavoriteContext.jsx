import { createContext, useState } from "react";

export const favoriteContext = createContext();

function Example({ children }) {
  const [favorites, setFavorites] = useState([]);
  return (
    <favoriteContext.Provider value={{ favorites, setFavorites }}>
      {children}
    </favoriteContext.Provider>
  );
}

export default Example;
