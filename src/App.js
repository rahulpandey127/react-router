import "./App.css";
import { Header } from "./Header";
import Home from "./components/Home";
import About from "./components/About";
import Course from "./components/Course";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Nav from "./components/Nav";
import Error from "./components/Error";
import Movies from "./components/Movies";
import Users from "./components/Users";
import UserDetails from "./components/UserDetails";
import Practice from "./components/Practice";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

function App() {
  return (
    <div className="App">
      <Header />
      <Router>
        <Nav />
        <Routes>
          <Route path="/app" element={<Home />}>
            <Route index element={<Movies />} />
            <Route path="users" element={<Users />} />
            <Route path="users/:id" element={<UserDetails />} />
            <Route path="movies" element={<Movies />} />
          </Route>

          <Route path="/about" element={<About />} />
          <Route path="/course" element={<Course />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="*" element={<Error />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
