import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./components/LandingPage";
import AboutPage from "./components/AboutPage";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import RegisterPage from "./components/RegisterPage";
import { Toaster } from "react-hot-toast";
import Login from "./components/Login";
import DashboardLayout from "./components/Dashboard/DashboardLayout";
import RedirectPage from "./components/RedirectPage";
import PrivateRoute from "./PrivateRoute";
import ErrorPage from "./components/ErrorPage";
export default function App() {
  return (

     <BrowserRouter>
     <Navbar />
     <Toaster/>
      <Routes>

        <Route path='/' element={
         
          <LandingPage/>
          
          }/>
        <Route path='/about' element={<AboutPage/>}/>
        <Route path='/register' element={
           <PrivateRoute publicPage={true}>
          <RegisterPage/>
          </PrivateRoute>
          }/>
         <Route path='/login' element={
          <PrivateRoute publicPage={true}>
          <Login/> </PrivateRoute>
          
          }/>
         <Route path='/dashboard' element={
          <PrivateRoute publicPage={false}>
          <DashboardLayout/></PrivateRoute>
        
        }/>
         

        <Route path="/s/:shortUrl" element={<RedirectPage />} />
        <Route path="/error" element={<ErrorPage />} />
          <Route
                      path="*"
             element={
                  <ErrorPage message="We can't seem to find the page you're looking for" />
                 }
                />
        

      </Routes>

      <Footer />
      </BrowserRouter>

  );
}