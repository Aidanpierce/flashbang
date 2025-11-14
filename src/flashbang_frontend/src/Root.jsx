import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route} from "react-router-dom";
import {Grid2} from "@mui/material";
import ErrorBoundary from "./components/ErrorBoundary";
import MenuBar from "./components/MenuBar";
import Home from "./components/Home";
import Login from "./components/Login";

function Root() {

    const menuBarLinks = [
        {url: "/", label: "Home"},
        {url: "/login", label: "Login"},
        {url: "/logout", label: "Logout"}
    ]


    return (
        <ErrorBoundary>
            <MenuBar links={menuBarLinks}/>
            <BrowserRouter>
                <Routes>
                    <Route element={<Home/>} path={`/`}/>
                    <Route element={<Login/>} path={`/login`}/>
                </Routes>
            </BrowserRouter>
        </ErrorBoundary>
    );
}

export default Root;