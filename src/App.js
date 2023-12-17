import React, { useState, useEffect } from "react";
import {BrowserRouter,Routes, Route} from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';
import 'bootstrap/dist/js/bootstrap.bundle';
import 'bootstrap/dist/css/bootstrap.min.css';
import Loader from "./pages/Loader"
import Home from "./pages/Home";
import Login from "./pages/Login";
import Logout from "./pages/Logout";
import Dashboard from "./admin/Dashboard";
import  PrivateRoute from "./pages/Private";
import NotFoundPage from './pages/NotFoundPage';
import Slide from './admin/Slide';
import AddSlide from "./admin/AddSlide";
import Update from "./admin/Updates";
import AddUpdate from "./admin/AddUpdate";
import Events from "./admin/Events";
import  AddEvents from "./admin/AddEvents";
import AddGallery from "./admin/AddGallery";
import Gallery from "./admin/Gallery";
import News from "./admin/News";
import AddNews from "./admin/AddNews";
import AddVideo from "./admin/AddVideo";
import Video from "./admin/Video";
import AddMenu from "./admin/AddMenu";
import Menu from "./admin/Menu";
import ShowMenu from "./pages/Menu";
import Showupdate from "./pages/Update";
import Singleupdate from "./pages/SingleUpdate";
import ShowEvents from "./pages/Events";
import SingleEvents from "./pages/SingleEvents";
import Showgallery from "./pages/Gallery";
import Shownews from "./pages/News";
import Showvideos from "./pages/Videos";
import AddAward from "./admin/AddAward";
import Awards from "./admin/Awards";
import Aajinbadal from "./pages/Aajinbadal";
import Feedback from "./pages/Feedback";
import Feedbacks from "./admin/Feedback";
import Groupbooking from "./admin/Groupbooking";
import Socialwork  from "./admin/Socialwork";
import AddSocialwork from "./admin/AddSocialwork";
import Contactus from "./admin/Contactus";
import Booking from "./pages/Booking";
import GroupBooking from "./pages/GroupBooking";
import FreeBooking from "./pages/FreeBooking";
import AdminPaidBooking from "./admin/PaidBooking";
import AdminFreeBooking from "./admin/FreeBooking";
import Terms from "./pages/TermsAndCondition";
import Refund from "./pages/RefundPolicy";
import Privacy from "./pages/PrivacyPolicy";
import Aboutus from "./pages/Aboutus";
import UpdateMenu from "./admin/UpdateMenu";
import EditUpdate from "./admin/EditUpdate";
import EditEvent from "./admin/EditEvent";
import EditNews from "./admin/EditNews";
import EditGallery from "./admin/EditGallery";
import EditSocial from "./admin/EditSocial";
import { Helmet } from "react-helmet";
import favicon from "./assets/favicon.ico";
import logo from "./assets/logo.png";
import QR from "./pages/qr";
import PaySuccess from "./pages/PaySuccess";
import PayFail from "./pages/PayFail";
function App() {
  const [isLoading, setIsLoading] = useState(true);
 
  useEffect(() => {
    // Simulate a loading delay (e.g., fetch data from an API)
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    // Clean up the timer on component unmount
    return () => clearTimeout(timer);
  }, []);

  return (
    <BrowserRouter>
    <div className="App">
     <Helmet>
      <title>Pustakancha Hotel</title>
      <meta name="description" content="Welcome to the “Pustkanch Hotel” , where you may enjoy delicious food and reading. “Pustkanch Hotel”, founded on DEC 30 , 2010, by Smt. Bhimabai Sampat Jondhale, also known as Pustkanchi Aai Mother of Books, is a retreat for individuals who value exquisite food and the wonderful pleasure of immersing themselves in a good book." /> 
     <meta name="keywords" content="Pustakancha Hotel,Nashik,Hotel,Aajinch Hotel,pustkancha" />

     <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="पुस्तकांचं हॉटेल" />
        <meta name="twitter:description" content="खाद्यसंस्कृतीत वाचनसंस्कृती रुजवणारं जगातलं पहिलं हॉटेल" />
        <meta name="twitter:image" content={logo} />
        <link rel="icon" href={logo} />

  <meta name="googlebot" content="index"/>
  <meta name="robots" content="index" />
  <meta name="googlebot" content="follow" />
  <meta name="robots" content="follow" />
  <meta property="og:title" content="पुस्तकांचं हॉटेल"/>
  <meta property="og:description" content="खाद्यसंस्कृतीत वाचनसंस्कृती रुजवणारं जगातलं पहिलं हॉटेल." />
  <meta property="og:image" content={logo} />
   <meta property="og:url" content="https://pustakanchhotel.com/" />
 
  <meta property="og:type" content="website" />
  <meta http-equiv="content-language" content="en-US" />
    <meta http-equiv="content-language" content="mr-IN" />
  

     </Helmet>
    <ToastContainer position="top-center"/>
    {isLoading ? (
          <Loader />
        ) : (
      <Routes>
        {/* pages */}
        <Route path="*" element={<NotFoundPage />} />
        <Route exact path="/" element={<Home />} />
        <Route exact path="/menu" element={<ShowMenu />} />
        <Route exact path="/update" element={<Showupdate />} />
        <Route exact path='/update/:id' element={<Singleupdate />} />
        <Route exact path="/events" element={<ShowEvents />} />
        <Route exact path='/events/:id' element={<SingleEvents/>} />
        <Route exact path="/gallery" element={<Showgallery/>} />
        <Route exact path="/news" element={<Shownews/>} />
        <Route exact path="/videos" element={<Showvideos/>} />
        <Route exact path="/aajinbadal" element={<Aajinbadal/>} />
        <Route exact path="/groupbooking" element={<GroupBooking/>} />
        <Route exact path="/feedback" element={<Feedback/>} />
        <Route exact path="/freebooking/:eventid/:title" element={<FreeBooking />} />
        <Route exact path="/paid/booking/:eventid/:amount/:title" element={<Booking />} />
        <Route exact path="/termsandcondition" element={<Terms/>} />
        <Route exact path="/refundpolicy" element={<Refund/>} />
        <Route exact path="/privacypolicy" element={<Privacy/>} />
        <Route exact path="/aboutus" element={<Aboutus />} />
        <Route exact path="/qr" element={<QR />} />
        <Route exact path="/paymentsuccess" element={<PaySuccess/>} />
        <Route exact path="/paymentfail" element={<PayFail/>} />

        {/* Admin */}
        <Route exact path="/login" element={<Login />} />
        
        <Route exact path="/admin" element={<PrivateRoute />}>
            <Route exact path="/admin/dashboard" element={<Dashboard />} />
            <Route exact path="/admin/slide" element={<Slide  />} />
            <Route exact path="/admin/socialwork" element={<Socialwork  />} />
            <Route exact path="/admin/socialwork/add" element={<AddSocialwork  />} />
            <Route exact path="/admin/socialwork/edit/:id" element={<EditSocial/>} />
            <Route exact path="/admin/slide/add" element={<AddSlide />} />
            <Route exact path="/admin/updates" element={<Update />} />
            <Route exact path="/admin/updates/add" element={<AddUpdate />} />
            <Route exact path="/admin/update/edit/:id" element={<EditUpdate/>} />
            <Route exact path="/admin/events" element={<Events />} />
            <Route exact path="/admin/events/add" element={<AddEvents />} />
            <Route exact path="/admin/event/edit/:id" element={<EditEvent/>} />
            <Route exact path="/admin/gallery" element={<Gallery />} />
            <Route exact path="/admin/gallery/add" element={<AddGallery />} />
            <Route exact path="/admin/gallery/edit/:id" element={<EditGallery/>} />
            <Route exact path="/admin/news" element={<News />} />
            <Route exact path="/admin/news/add" element={<AddNews />} />
            <Route exact path="/admin/news/edit/:id" element={<EditNews/>} />
            <Route exact path="/admin/videos" element={<Video/>} />
            <Route exact path="/admin/videos/add" element={<AddVideo/>} />
            <Route exact path="/admin/menu" element={<Menu/>} />
            <Route exact path="/admin/menu/add" element={<AddMenu/>} />
            <Route exact path="/admin/menu/edit/:id" element={<UpdateMenu/>} />
            <Route exact path="/admin/awards" element={<Awards/>} />
            <Route exact path="/admin/awards/add" element={<AddAward/>} />
            <Route exact path="/admin/feedbacks" element={<Feedbacks/>} />
            <Route exact path="/admin/groupbooking" element={<Groupbooking/>} />
            <Route exact path="/admin/contactus" element={<Contactus/>} />
            <Route exact path="/admin/events/paidbooking" element={<AdminPaidBooking/>} />
            <Route exact path="/admin/events/freebooking" element={<AdminFreeBooking/>} />
            <Route exact path="/admin/logout" element={<Logout />} />
            </Route>
        </Routes>
        )}
    </div>
    </BrowserRouter>
  );
}


export default App; 