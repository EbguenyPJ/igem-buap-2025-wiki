import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, Users, Trophy } from "lucide-react"
import tochtliImg from "@/assets/images/hp-images/tochtli.png"
import { useEffect } from "react"
import { useNavigate } from "react-router-dom"

export function Overview() {
  const navigate = useNavigate()
  useEffect(() => {
    const mainEl = document.querySelector('main') as HTMLElement | null
    if (!mainEl) return
    const removedClasses: string[] = []
    ;['h-screen', 'items-center', 'justify-center'].forEach(cls => {
      if (mainEl.classList.contains(cls)) {
        mainEl.classList.remove(cls)
        removedClasses.push(cls)
      }
    })
    const prev = {
      height: mainEl.style.height,
      alignItems: mainEl.style.alignItems,
      justifyContent: mainEl.style.justifyContent,
    }
    mainEl.style.height = 'auto'
    mainEl.style.alignItems = 'stretch'
    mainEl.style.justifyContent = 'flex-start'
    return () => {
      removedClasses.forEach(c => mainEl.classList.add(c))
      mainEl.style.height = prev.height
      mainEl.style.alignItems = prev.alignItems
      mainEl.style.justifyContent = prev.justifyContent
    }
  }, [])
  return (
    <div className="font-nunito">
      {/* Main Content Container */}
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-[#292B60] mb-6">Human Practices</h1>
          <p className="text-xl md:text-2xl text-[#292B60]/90 font-medium mb-4 italic">
            "Biotechnology that breathes culture, ethics and social commitment."
          </p>
          <p className="text-lg text-[#292B60]/80 max-w-4xl mx-auto leading-relaxed">
            Our project was born on November 14, 2024, inspired by the desire to transform curiosity into
            action. We create pulmonary surfactant solutions that not only solve real medical problems, but
            also touch lives and offer accessible alternatives for our community.
          </p>
        </div>

        {/* Three Pillars Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Pillar 1: Education */}
          <Card className="border-[#B8C8E8] hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white cursor-pointer group"
                onClick={() => navigate('/education')}>
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#B8C8E8] to-[#292B60] rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                  <BookOpen className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#292B60] mb-4 group-hover:text-[#1e2a5e] transition-colors">Education and Communication</h3>
              </div>
              <div className="space-y-4 text-[#292B60]/80">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm">School workshops from elementary to high school</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm">DNA extraction with household materials</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm">Audiovisual capsules and digital content</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm">Talks about biotechnology and ethics</p>
                </div>
              </div>
              <div className="mt-6 text-center">
                <Button variant="outline" className="border-[#292B60] text-[#292B60] hover:bg-[#292B60] hover:text-white transition-all duration-300">
                  See more details →
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Pillar 2: History */}
          <Card className="border-[#B8C8E8] hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white cursor-pointer group"
                onClick={() => navigate('/history')}>
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#B8C8E8] to-[#292B60] rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Users className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#292B60] mb-4 group-hover:text-[#1e2a5e] transition-colors">History</h3>
              </div>
              <div className="space-y-4 text-[#292B60]/80">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm">The birth of a scientific dream</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm">The search for a medical purpose</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm">Support materials for families</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm">Analysis of expression platforms</p>
                </div>
              </div>
              <div className="mt-6 text-center">
                <Button variant="outline" className="border-[#292B60] text-[#292B60] hover:bg-[#292B60] hover:text-white transition-all duration-300">
                  See more details →
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Pillar 3: About Us */}
          <Card className="border-[#B8C8E8] hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white cursor-pointer group"
                onClick={() => navigate('/us')}>
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#B8C8E8] to-[#292B60] rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Trophy className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#292B60] mb-4 group-hover:text-[#1e2a5e] transition-colors">About Us</h3>
              </div>
              <div className="space-y-4 text-[#292B60]/80">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm">Design of sustainable bioproducts</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm">Collaborative science and open access</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm">Orientation toward the common good</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm">Animal-derivative-free approach</p>
                </div>
              </div>
              <div className="mt-6 text-center">
                <Button variant="outline" className="border-[#292B60] text-[#292B60] hover:bg-[#292B60] hover:text-white transition-all duration-300">
                  See more details →
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tochtli Section */}
        <div className="bg-white rounded-3xl p-8 mb-16 border border-[#B8C8E8]/30">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-[#292B60] mb-6">Tochtli: Our Guardian of Breath</h3>
              <p className="text-lg text-[#292B60]/80 mb-6 leading-relaxed">
                We developed the educational comic <strong>"Tochtli, the Guardian of Breath"</strong>, starring a teporingo, an endemic rabbit species from Puebla. This character serves as a cultural bridge between scientific knowledge and our local identity, bringing synthetic biology closer to communities.
              </p>
              <div className="flex flex-wrap items-center gap-4 text-[#292B60]/70">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-[#B8C8E8] rounded-full"></div>
                  <span className="text-sm">Cultural identity</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-[#B8C8E8] rounded-full"></div>
                  <span className="text-sm">Accessible education</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-[#B8C8E8] rounded-full"></div>
                  <span className="text-sm">Local connection</span>
                </div>
              </div>
            </div>
            <div className="text-center">
              <button
                onClick={() => { window.location.href = `${import.meta.env.BASE_URL}tochtli-story/book-style` }}
                className="inline-flex items-center justify-center w-40 h-40 rounded-full mb-4  hover:scale-105 transition-all duration-300 cursor-pointer group"
              >
                <img 
                  src={tochtliImg} 
                  alt="Tochtli" 
                  className="w-36 h-36 object-contain group-hover:animate-bounce drop-shadow-lg"
                />
              </button>
              <p className="text-[#292B60] font-semibold italic mb-2 max-w-sm mx-auto">
                "From the smallest burrow, an idea can arise that changes the world's breath"
              </p>
              <p className="text-sm text-[#292B60]/60">Click on Tochtli to learn his story!</p>
            </div>
          </div>
        </div>

        {/* Video Section */}
        <div className="bg-gradient-to-l from-[#FFFAF5] to-[#B8C8E8]/20 rounded-3xl p-8 border border-[#B8C8E8]/30">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-[#292B60] mb-4">Our Impact in Action</h3>
            <p className="text-lg text-[#292B60]/80 max-w-3xl mx-auto leading-relaxed">
              Discover how we are transforming biotechnology and creating meaningful connections between science and our Puebla community through this short film.
            </p>
          </div>
          
          <div className="relative max-w-4xl mx-auto">
            <div className="aspect-video bg-white rounded-2xl shadow-2xl border border-[#B8C8E8]/30 overflow-hidden">
              <iframe
                className="w-full h-full rounded-2xl"
                src="https://video.igem.org/videos/embed/biyyzJQaha54wmo8qCG6Mh"
                title="BUAP-SurFactory Video"
                frameBorder="0"
                allowFullScreen
                sandbox="allow-same-origin allow-scripts allow-popups"
              >
                Your browser does not support the embedded video element.
              </iframe>
            </div>
            
            {/* Video Caption */}
            <div className="mt-6 text-center">
              <p className="text-[#292B60]/70 text-sm italic">
                "Biotechnology that breathes culture, ethics, and social commitment" - A journey through our project
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}