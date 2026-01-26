import About from "./components/About";
import Contact from "./components/Contact";
import Doctors from "./components/Doctors";
import Features from "./components/Features";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import '@n8n/chat/style.css';
// import { createChat } from '@n8n/chat';
import { useEffect } from "react";
function App() {


// useEffect(()=>{

// createChat({
// 			webhookUrl: 'https://fluxigoc.app.n8n.cloud/webhook/039cf66c-8c9f-4134-bd5f-d1da2fdee73e/chat'
// 		});

// },[])


  return (
    <>
      <div className="bg-slate-50 text-slate-600 antialiased selection:bg-blue-100 selection:text-blue-700 min-h-screen">
        <Navbar />

        <main>
          <Hero />
          <Features/>
          <About/>
          <Doctors/>
          <Contact/>
        </main>
        <Footer/>
      </div>
    </>
  );
}

export default App;
