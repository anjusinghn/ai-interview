import Header from "./components/Header"
import Hero from "./components/Hero"
import Features from "./components/Features"
import MeetingsAutopilot from "./components/MeetingsAutopilot"
import KeyBenefits from "./components/KeyBenefits"
import HowItWorks from "./components/HowItWorks"
import Comparison from "./components/Comparison"
import Pricing from "./components/Pricing"
import FAQ from "./components/FAQ"
import FinalCTA from "./components/FinalCTA"
import Footer from "./components/Footer"

export default function Home() {
  return (
    <div className="min-h-screen ocean-bg relative">
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <MeetingsAutopilot />
        <Features />
        <KeyBenefits />
        <Comparison />
        <Pricing />
        <FinalCTA />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}
