import { Instagram, Linkedin, Mail } from "lucide-react"

export default function Footer() {
  return (
    <footer className="relative bg-[#00172B]/80 text-white py-8 md:py-12">
      {/* Multiple Wave SVG designs */}
      <div className="absolute inset-0 overflow-hidden">
        <svg className="absolute bottom-0 w-full h-20 opacity-25" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C300,40 600,80 900,60 C1100,50 1200,0 1200,0 L1200,120 L0,120 Z" fill="#3B82F6" />
        </svg>
        <svg className="absolute bottom-0 w-full h-16 opacity-20" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,20 C400,0 800,40 1200,20 L1200,120 L0,120 Z" fill="#60A5FA" />
        </svg>
        <svg className="absolute bottom-0 w-full h-12 opacity-15" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,40 C200,20 400,60 600,40 C800,20 1000,60 1200,40 L1200,120 L0,120 Z" fill="#93C5FD" />
        </svg>
        <svg className="absolute bottom-0 w-full h-8 opacity-10" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,60 C300,40 600,80 900,60 C1100,50 1200,60 1200,60 L1200,120 L0,120 Z" fill="#DBEAFE" />
        </svg>
      </div>
      
      <div className="relative z-10 container mx-auto px-4">
        <div className="hidden md:grid grid-cols-4 gap-8 mb-8">
          {/* Logo and tagline */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img
                src="/logo.svg"
                alt="SalesLift"
                width={36}
                height={36}
              />
              <h3 className="text-xl font-semibold">SalesLift</h3>
            </div>
            <p className="text-gray-400 text-sm">AI that leads your meetings, not just logs them.</p>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#comparison" className="hover:text-white transition-colors">Comparison</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Status</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom compact section */}
        <div className="border-t border-white/10 pt-4 md:pt-6 flex flex-col md:flex-row justify-between items-center gap-3 md:gap-4">
          <div className="flex items-center gap-2">
            <img src="/logo.svg" alt="SalesLift" width={20} height={20} />
            <p className="text-gray-400 text-xs md:text-sm">© 2024 Saleslift</p>
          </div>
          <div className="flex items-center space-x-3">
            <a href="mailto:rishi@saleslift.in" className="text-gray-400 hover:text-white transition-colors p-1.5 hover:bg-white/10 rounded-lg"><Mail size={16} /></a>
            <a href="https://www.instagram.com/rishivhavle" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors p-1.5 hover:bg-white/10 rounded-lg"><Instagram size={16} /></a>
            <a href="https://www.linkedin.com/in/rishi-vhavle-35a166296/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors p-1.5 hover:bg-white/10 rounded-lg"><Linkedin size={16} /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}
