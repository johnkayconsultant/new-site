import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";
// import Contact from "./Contact";
// import ContactSection from "@/components/ContactSection";
import SectionPreview from "@/components/SectionPreview";
import CTASection from "@/components/CTASection";
import AboutSection from "@/components/AboutSection";
import TestimonialSection from "@/components/TestimonialSection";
import PartnerSection from "@/components/PartnerSection";
import BlogSection from "@/components/BlogSection";


const Home=()=> {
  
    return (
        <div className="bg-background min-h-screen">
    <Header/>
    <HeroSection/>
    <BlogSection/>
    <SectionPreview/>
    <CTASection/>
    {/* <ContactSection/> */}
    <AboutSection/>
    <TestimonialSection/>
    <PartnerSection/>
    <Footer/>
    
    {/* <Contact/> */}
   
    
    </div>
  );
};

export default Home