import PopularBooks from "../PopularBooks/PopularBooks";
import Banner from "../Banner/Banner";
import AboutBookHaven from "../AboutBookHaven/AboutBookHaven";
import TopGenres from "../TopGenres/TopGenres";


import TopBooks from "../TopRatedBooks/TopBooks";
import axios from "axios";
import DarkLight from "../DarkLight/DarkLight";
import Features from "../Features/Features";
import Services from "../Services/Services";
import Categories from "../Categories/Categories";
import Testimonials from "../Testimonials/Testimonials";
import FAQSection from "../FAQSection/FAQSection";
import CTA from "../CTA/CTA";
import Newsletter from "../Newsletter/Newsletter";

//axios 5
const popularBooksPromise = axios
  .get("https://the-book-haven-server-rose.vercel.app/all-books")
  .then((res) => res.data);



const Home = () => {
  return (
    <div className="transition-colors duration-500 min-h-screen mt-16">
     <DarkLight></DarkLight>

      {/* Main Sections */}
      <Banner />
      <PopularBooks popularBooksPromise={popularBooksPromise} />
      <AboutBookHaven />
      <TopGenres />
      <Features></Features>
      <Services></Services>
      <Categories></Categories>
      <Testimonials></Testimonials>
      <FAQSection></FAQSection>
      <CTA></CTA>
      <Newsletter></Newsletter>
      {/* <TopBooks></TopBooks> */}
    </div>
  );
};

export default Home;

