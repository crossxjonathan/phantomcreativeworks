import { BrowserRouter, Route, Routes } from "react-router-dom";

import MainLayout from "./component/hoc/mainlayout";
import LandingPage from "./pages/landingpage";
import SignIn from "./pages/signin";
import SignUp from "./pages/signup";

import "aos/dist/aos.css";
import Dashboard from "./pages/dashboard";
import DashboardLayout from "./component/hoc/dashboardlayout";
import Profile from "./pages/profile";
import Order from "./pages/order";
import Bookmark from "./pages/bookmark";
import Chat from "./pages/chat";
import Detail from "./pages/detail";
import Cart from "./pages/cart";
import Aboutuspage from './component/about us/page';

const TheRoute = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route exact path={`/`} element={<LandingPage />} />
          <Route exact path={`/aboutus`} element={<Aboutuspage />} />
        </Route>
        <Route exact path={`/sign-in`} element={<SignIn />} />
        <Route exact path={`/sign-up`} element={<SignUp />} />
        <Route element={<DashboardLayout />}>
          <Route exact path={`/dashboard/home`} element={<Dashboard />} />
          <Route exact path={`/dashboard/profile`} element={<Profile />} />
          <Route exact path={`/dashboard/chat`} element={<Chat />} />
          <Route exact path={`/dashboard/order`} element={<Order />} />
          <Route exact path={`/dashboard/bookmark`} element={<Bookmark />} />
          <Route exact path={`/dashboard/detail`} element={<Detail />} />
          <Route exact path={`/dashboard/cart`} element={<Cart />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default TheRoute;
