import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronDown, Dna, Users, Trophy, BookOpen, Mail, Github, Instagram, X } from "lucide-react"

export function Home() {
  const [isVisible, setIsVisible] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const [showTochtliModal, setShowTochtliModal] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#B8C8E8]/40 via-[#FFFAF5] to-[#292B60]/30">
      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Talavera Background */}
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: `url('/buap-puebla/public/talavera-background.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            transform: `translateY(${scrollY * 0.3}px)`,
          }}
        />
        {/* Blue Gradient Overlay */}

        <div className="container mx-auto px-4 text-center relative z-20">
          <div
            className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <div className="mb-8 flex justify-center">
              <div className="relative">
                <img
                  src="/buap-puebla/public/igem-buap-logo.png"
                  alt="iGEM BUAP Logo"
                  width={200}
                  height={200}
                  className="animate-pulse"
                  style={{
                    animation: 'breathe 3s ease-in-out infinite',
                    transformOrigin: 'center center'
                  }}
                />
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-[#292B60] mb-6 leading-tight">
              <span className="bg-gradient-to-r from-[#292B60] to-[#B8C8E8] bg-clip-text text-transparent">
                iGEM BUAP
              </span>
              <br />
              <span className="text-3xl md:text-4xl font-normal">Puebla 2025</span>
            </h1>

            <p className="text-xl md:text-2xl text-[#292B60]/80 mb-8 max-w-3xl mx-auto leading-relaxed">
              Pioneering synthetic biology solutions for a sustainable future. Join us in our journey to engineer
              biology for the betterment of humanity.
            </p>

            <div className="flex flex-col sm:flex-row gap-10 justify-center items-center">
              <Button
                onClick={() => scrollToSection("project")}
                className="bg-[#292B60] hover:bg-[#292B60]/90 text-white px-8 py-3 text-lg rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                Discover Our Project
              </Button>
              <Button
                onClick={() => scrollToSection("team")}
                variant="outline"
                className="border-[#292B60] text-[#292B60] hover:bg-[#292B60] hover:text-white px-8 py-3 text-lg rounded-full transition-all duration-300 hover:scale-105"
              >
                Meet the Team
              </Button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-[#292B60]" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white relative">
        <div
          className="absolute inset-0 opacity-8"
          style={{
            backgroundImage: `url('/talavera-background.jpg')`,
            backgroundSize: "120%",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />
        {/* Blue Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#B8C8E8]/20 via-transparent to-[#292B60]/15" />
        <div className="w-full px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#292B60] mb-6">About iGEM BUAP</h2>
            <p className="text-xl text-[#292B60]/80 max-w-3xl mx-auto">
              We are a passionate team of students from Benemérita Universidad Autónoma de Puebla, competing in the
              International Genetically Engineered Machine competition.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-[#B8C8E8] hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-8 text-center">
                <Dna className="w-16 h-16 text-[#292B60] mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-[#292B60] mb-4">Innovation</h3>
                <p className="text-[#292B60]/80">
                  Pushing the boundaries of synthetic biology with cutting-edge research and creative solutions.
                </p>
              </CardContent>
            </Card>

            <Card className="border-[#B8C8E8] hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-8 text-center">
                <Users className="w-16 h-16 text-[#292B60] mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-[#292B60] mb-4">Collaboration</h3>
                <p className="text-[#292B60]/80">
                  Working together across disciplines to tackle complex biological challenges.
                </p>
              </CardContent>
            </Card>

            <Card className="border-[#B8C8E8] hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-8 text-center">
                <Trophy className="w-16 h-16 text-[#292B60] mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-[#292B60] mb-4">Excellence</h3>
                <p className="text-[#292B60]/80">
                  Striving for the highest standards in research, presentation, and scientific integrity.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Project Section */}
      <section id="project" className="py-20 bg-gradient-to-br from-[#B8C8E8]/30 via-[#FFFAF5] to-[#292B60]/20">
        <div className="w-full px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#292B60] mb-6">Our Project</h2>
            <p className="text-xl text-[#292B60]/80 max-w-3xl mx-auto">
              Discover how we're using synthetic biology to address real-world challenges and create sustainable
              solutions for the future.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-[#292B60] mb-6">Engineering Biology for Impact</h3>
              <p className="text-lg text-[#292B60]/80 mb-6 leading-relaxed">
                Our team is developing innovative biotechnological solutions that combine traditional knowledge with
                modern synthetic biology techniques. We focus on creating sustainable and accessible technologies that
                can make a real difference in our community and beyond.
              </p>
              <Button className="bg-[#292B60] hover:bg-[#292B60]/90 text-white px-6 py-3 rounded-full">
                Learn More About Our Research
              </Button>
            </div>
            <div className="relative">
              <div className="bg-white rounded-2xl p-8 shadow-2xl border border-[#B8C8E8]/20">
                <div className="aspect-video bg-gradient-to-br from-[#B8C8E8] to-[#292B60] rounded-xl flex items-center justify-center">
                  <BookOpen className="w-24 h-24 text-white" />
                </div>
                <h4 className="text-xl font-bold text-[#292B60] mt-4 mb-2">Project Highlights</h4>
                <ul className="text-[#292B60]/80 space-y-2">
                  <li>Sustainable biotechnology solutions</li>
                  <li>Community-focused applications</li>
                  <li>Innovative research methodologies</li>
                  <li>Environmental impact considerations</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
