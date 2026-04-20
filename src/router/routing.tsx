import { Route, Routes } from "react-router-dom";
import { NavBar } from "../components/NavBar";
import { Signup } from "../redux/features/users/Signup";
import { AddEvent } from "../redux/features/event/AddEvent";
import { EventCategoryComponent } from "../redux/features/eventCategory/EventCategory";
import { Event } from "../redux/features/event/Event";
import { ShowAllEvents } from "../redux/features/event/ShowAllEvent";
import AppLayout from "../components/LayOut";
import { Login } from "../redux/features/users/Login";
import { HomePage } from "../components/HomePage";
import { InvitedList } from "../redux/features/invited/InvitedList";
import { Footer } from "../components/Footer";

export const Routing = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />}></Route>
      <Route path="/" element={<AppLayout />}>
        <Route path="/NavBar" element={<NavBar />}></Route>
        <Route path="/Signup" element={<Signup />}></Route>
        <Route path="/Event" element={<Event />}></Route>
        <Route path="/AddEvent" element={<AddEvent />}></Route>
        <Route
          path="/EventCategory"
          element={<EventCategoryComponent />}
        ></Route>
        <Route path="/ShowAllEvents" element={<ShowAllEvents />}></Route>
        <Route path="/HomePage" element={<HomePage />}></Route>
        <Route path="/Invited" element={<InvitedList />}></Route>
        <Route path="/Footer" element={<Footer />}></Route>
      </Route>
      <Route path="/Login" element={<Login />}></Route>
      <Route path="*" element={<h1>404 Not Found</h1>}></Route>
    </Routes>
  );
};
