import React from "react";
import "./App.css";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";

// Components
import Home from "./Home";
import About from "./About";
import Linkbar from "./Linkbar";
import Page404 from "./Page404";
import User from "./User";
import Contact from "./Components/Contact";
import Channel from "./Components/Channel";
import Company from "./Components/Company";
import Other from "./Components/Other";
import Login from "./Components/Login";
import Protected from "./Components/Protected";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <h1>Main Page</h1>
        <Linkbar />

        <Routes>
          {/* Redirect root to /home */}
          <Route path="/" element={<Navigate to="/home" />} />
          
          {/* Protected Routes */}
          <Route path="/home" element={<Protected Component={Home} />} />
          <Route path="/about" element={<Protected Component={About} />} />
          
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/user/:name" element={<User />} />
      
          {/* Nested Routes */}
          <Route path="/contact/" element={<Contact />}>
            <Route path="channel" element={<Channel />} />
            <Route path="company" element={<Company />} />
            <Route path="other" element={<Other />} />
          </Route>

          {/* 404 Page */}
          <Route path="*" element={<Page404 />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;