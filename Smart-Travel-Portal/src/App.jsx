
import { useState, useEffect } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Navigate
} from "react-router-dom";

import InquiryForm from "./components/InquiryForm";
import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import DestinationDetails from "./pages/DestinationDetails";
import Signup from "./pages/Signup";
import About from "./pages/About";
import Contact from "./pages/Contact";

import DestinationList from "./components/DestinationList";
import DestinationSearch from "./components/DestinationSearch";
import DestinationFilters from "./components/DestinationFilters";
import TourPackages from "./components/TourPackages";

import AdminDashboard from "./Admin/Pages/AdminDashboard";
import ManageDestinations from "./Admin/Pages/ManageDestinations";
import ManagePackages from "./Admin/Pages/ManagePackages";
import ManageCategories from "./Admin/Pages/ManageCategories";
import ManageUsers from "./Admin/Pages/ManageUsers";
import ManageOffers from "./Admin/Pages/ManageOffers";
import Settings from "./Admin/Pages/Settings";

import destinations from "./data/destinations.json";

import "./App.css";

function AppContent() {

  const location = useLocation();

  const [successMessage, setSuccessMessage] = useState(
    location.state?.message || ""
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");
  const [region, setRegion] = useState("All");
  const [budget, setBudget] = useState("All");

  const isLoggedIn =
    localStorage.getItem("isLoggedIn") === "true";

  const isAuthPage =
    location.pathname === "/signup";

  const isAdminPage =
    location.pathname.startsWith("/admin");

  useEffect(() => {

    if (location.state?.message) {

      setSuccessMessage(location.state.message);

      const timer = setTimeout(() => {
        setSuccessMessage("");
      }, 3000);

      return () => clearTimeout(timer);
    }

  }, [location.state]);


  useEffect(() => {

    const params = new URLSearchParams(location.search);

    const selectedCategory = params.get("category");

    setCategory(selectedCategory || "All");

  }, [location.search]);


  const [favoriteIds, setFavoriteIds] = useState(() => {

    const savedFavorites = localStorage.getItem("favorites");

    return savedFavorites
      ? JSON.parse(savedFavorites)
      : [];

  });


  useEffect(() => {

    localStorage.setItem(
      "favorites",
      JSON.stringify(favoriteIds)
    );

  }, [favoriteIds]);


  const toggleFavorite = (id) => {

    setFavoriteIds((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );

  };


  const filteredDestinations = destinations.filter((destination) => {

    const searchMatch =
      destination.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      destination.location.toLowerCase().includes(searchTerm.toLowerCase());

    const categoryMatch =
      category === "All" || destination.category === category;

    const regionMatch =
      region === "All" || destination.region === region;

    const budgetMatch =
      budget === "All" ||
      (budget === "Low" && destination.budget < 10000) ||
      (budget === "10000" && destination.budget >= 10000 && destination.budget < 15000) ||
      (budget === "15000" && destination.budget >= 15000 && destination.budget < 20000) ||
      (budget === "20000" && destination.budget >= 20000 && destination.budget < 25000) ||
      (budget === "25000" && destination.budget >= 25000 && destination.budget < 30000) ||
      (budget === "30000" && destination.budget >= 30000 && destination.budget < 40000) ||
      (budget === "40000" && destination.budget >= 40000 && destination.budget < 50000) ||
      (budget === "50000" && destination.budget >= 50000 && destination.budget < 60000) ||
      (budget === "60000" && destination.budget >= 60000 && destination.budget < 70000) ||
      (budget === "70000" && destination.budget >= 70000 && destination.budget < 80000) ||
      (budget === "80000" && destination.budget >= 80000 && destination.budget < 90000) ||
      (budget === "90000" && destination.budget >= 90000 && destination.budget <= 100000) ||
      (budget === "100000" && destination.budget > 100000);

    return searchMatch && categoryMatch && regionMatch && budgetMatch;

  });


  const favoriteDestinations = destinations.filter((destination) =>
    favoriteIds.includes(destination.id)
  );


  // Login protection

  if (
    !isLoggedIn &&
    location.pathname !== "/" &&
    location.pathname !== "/signup" &&
    location.pathname !== "/login"
  ) {

    return <Navigate to="/?showLogin=true" replace />;

  }


  if (isLoggedIn && isAuthPage) {

    return <Navigate to="/" replace />;

  }


  return (

    <>

      {!isAuthPage && !isAdminPage && <Header />}


      {successMessage && (

        <div className="success-toast">
          {successMessage}
        </div>

      )}


      <Routes>

        {/* Home Page */}

        <Route
          path="/"
          element={
            <Home
              favoriteIds={favoriteIds}
              toggleFavorite={toggleFavorite}
            />
          }
        />


        {/* Login and Signup */}

        <Route
          path="/login"
          element={<Navigate to="/?showLogin=true" replace />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />


        {/* Destinations Page */}

        <Route
          path="/destinations"
          element={

            <section>

              <h2>Popular Destinations</h2>

              <DestinationSearch onSearch={setSearchTerm} />

              <DestinationFilters
                category={category}
                setCategory={setCategory}
                region={region}
                setRegion={setRegion}
                budget={budget}
                setBudget={setBudget}
              />

              {filteredDestinations.length > 0 ? (

                <DestinationList
                  destinations={filteredDestinations}
                  favoriteIds={favoriteIds}
                  toggleFavorite={toggleFavorite}
                />

              ) : (

                <p>
                  No destinations found. Try another search or filter.
                </p>

              )}

            </section>

          }
        />


        {/* Destination Details */}

        <Route
          path="/destinations/:id"
          element={<DestinationDetails />}
        />


        {/* Travel Packages */}

        <Route
          path="/packages"
          element={<TourPackages />}
        />


        {/* Favorites */}

        <Route
          path="/favorites"
          element={
            <Favorites
              destinations={favoriteDestinations}
              favoriteIds={favoriteIds}
              toggleFavorite={toggleFavorite}
            />
          }
        />


        {/* About Us Page */}

        <Route
          path="/about"
          element={<About />}
        />


        {/* Contact Us Page */}

        <Route
          path="/contact"
          element={<Contact />}
        />


        {/* Inquiry Page */}

        <Route
          path="/inquiry"
          element={<InquiryForm />}
        />


        {/* Admin Dashboard */}

        <Route
          path="/admin"
          element={<AdminDashboard />}
        />

        <Route
          path="/admin/destinations"
          element={<ManageDestinations />}
        />

        <Route
          path="/admin/packages"
          element={<ManagePackages />}
        />

        <Route
          path="/admin/categories"
          element={<ManageCategories />}
        />

        <Route
          path="/admin/users"
          element={<ManageUsers />}
        />

        <Route
          path="/admin/offers"
          element={<ManageOffers />}
        />

        <Route
          path="/admin/settings"
          element={<Settings />}
        />


        {/* 404 Page */}

        <Route
          path="*"
          element={

            <section>

              <h1>404 - Page Not Found</h1>

              <p>
                Sorry, the page you are looking for does not exist.
              </p>

            </section>

          }
        />

      </Routes>


      {!isAuthPage && !isAdminPage && <Footer />}

    </>

  );

}


function App() {

  return (

    <BrowserRouter>

      <AppContent />

    </BrowserRouter>

  );

}


export default App;
