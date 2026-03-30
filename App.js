import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./Navbar";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Departments from "./pages/Departments";
import HR from "./pages/HR";
import Finance from "./pages/Finance";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./ProtectedRoute";

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(true); // simulate login

    return (
        <Router>
            <Navbar />

            <Routes>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/employees" element={<Employees />} />

                {/* Nested Routes */}
                <Route path="/departments" element={<Departments />}>
                    <Route path="hr" element={<HR />} />
                    <Route path="finance" element={<Finance />} />
                </Route>

                {/* Protected Route */}
                <Route
                    path="/profile/:id"
                    element={
                        <ProtectedRoute isLoggedIn={isLoggedIn}>
                            <Profile />
                        </ProtectedRoute>
                    }
                />

                {/* 404 */}
                <Route path="*" element={<NotFound />} />
            </Routes>
        </Router>
    );
}

export default App;