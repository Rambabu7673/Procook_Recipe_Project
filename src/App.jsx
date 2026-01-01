import React, { useCallback, useState } from 'react'
import Navbar from './Components/Navbar'
import RecipeeDetailView from './Components/RecipeeDetailView'
import SearchView from './Components/SearchView'
import Cusain from './Components/Cusain'
import HomeView from './Components/HomeView'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'

 const API_URL = "https://www.themealdb.com/api/json/v1/1/";
const App = () => {
  const [searchResult, setSearchResult] = useState([])
  const [searchLoading,setLoadingSearch]=useState(false)

  const searchFilter =useCallback(async (query,filterType) => {
    setSearchResult([]);
    setLoadingSearch(true);

     try {
      
       const res = await fetch(`${API_URL}filter.php?${filterType}=${query}`);
       if (!res.ok) throw new Error(`Error: ${res.status}`);
       const result = await res.json();
      setSearchResult(result?.meals || [])
     } catch (error) {
       console.log(error)
     } finally {
       setLoadingSearch(false)
     }
  }, [])
  console.log(searchResult)
  // Filter By category
  const filterByCategory = useCallback((category) => {
   searchFilter(category,"c")
 },[searchFilter])
  // Filter By Area
  const filterByArea = useCallback((area) => {
   searchFilter(area,"a")
 },[searchFilter])

  const handleSearch = useCallback(async (query) => {
    setSearchResult([]);
    setLoadingSearch(true);

     try {
      
       const res = await fetch(`${API_URL}search.php?s=${query}`);
       if (!res.ok) throw new Error(`Error: ${res.status}`);
       const result = await res.json();
       setSearchResult(Array.isArray(result?.meals) ? result.meals : []);
     } catch (error) {
       console.log(error)
     } finally {
       setLoadingSearch(false)
     }
  })

  return (
    <>
      <Router>
        <div className="min-h-screen bg-gray-950 font-sans text-gray-100">
          <Navbar handleSearch={handleSearch} />
          <Cusain searchFilter={filterByArea} />
          <Routes>
            <Route
              path="/"
              element={<HomeView filterByCategory={filterByCategory} />}
            />
            <Route path="/recipe/:id" element={<RecipeeDetailView />} />
            <Route
              path="/search/:query"
              element={
                <SearchView
                  meals={searchResult}
                  loading={searchLoading}
                  searchFilter={filterByArea}
                />
              }
            />
          </Routes>
        </div>
      </Router>
    </>
  );
}

export default App
