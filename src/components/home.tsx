import HeroSection from "./thanksgiving/HeroSection";
import FloatingLeaves from "./thanksgiving/FloatingLeaves";
import MessageCard from "./thanksgiving/MessageCard";
import Footer from "./thanksgiving/Footer";

function Home() {
  return (
    <div className="relative min-h-screen bg-cream-50">
      <FloatingLeaves />
      <div className="relative z-10">
        <HeroSection />
        <MessageCard />
        <Footer />
      </div>
    </div>
  );
}

export default Home;
