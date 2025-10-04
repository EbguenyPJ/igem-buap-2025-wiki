"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronDown, Dna, Users, Trophy, BookOpen, Mail, Github, Instagram, X } from "lucide-react"

export default function HomePage() {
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
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md z-50 border-b border-[#B8C8E8]/20 shadow-sm">
        <div className="container mx-auto px-4 py-4 md:py-6 flex items-center justify-between">
          <div className="flex items-center space-x-2 md:space-x-3">
            <img src="https://static.igem.wiki/teams/5575/wikisresource/home/logoprincipal.webp" alt="iGEM BUAP Logo" width={40} height={40} className="md:w-[50px] md:h-[50px] animate-pulse" />
            <span className="text-[#292B60] font-bold text-lg md:text-2xl">iGEM BUAP</span>
          </div>
          <div className="hidden md:flex space-x-8">
            <button
              onClick={() => scrollToSection("home")}
              className="text-[#292B60] hover:text-[#B8C8E8] transition-colors font-semibold text-lg tracking-wide"
            >
              HOME
            </button>
            <button
              onClick={() => scrollToSection("project")}
              className="text-[#292B60] hover:text-[#B8C8E8] transition-colors font-semibold text-lg tracking-wide"
            >
              Project
            </button>
            <button
              onClick={() => scrollToSection("team")}
              className="text-[#292B60] hover:text-[#B8C8E8] transition-colors font-semibold text-lg tracking-wide"
            >
              Team
            </button>
            <button
              onClick={() => scrollToSection("wetlab")}
              className="text-[#292B60] hover:text-[#B8C8E8] transition-colors font-semibold text-lg tracking-wide"
            >
              Wetlab
            </button>
            <button
              onClick={() => scrollToSection("model")}
              className="text-[#292B60] hover:text-[#B8C8E8] transition-colors font-semibold text-lg tracking-wide"
            >
              Model
            </button>
            <button
              onClick={() => scrollToSection("human-practices")}
              className="text-[#292B60] hover:text-[#B8C8E8] transition-colors font-semibold text-lg tracking-wide"
            >
              Human Practices
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button className="text-[#292B60] p-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16 md:pt-20">
        {/* Talavera Background */}
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: `url('./talavera-background.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            transform: `translateY(${scrollY * 0.3}px)`,
          }}
        />
        {/* Blue Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#B8C8E8]/60 via-[#FFFAF5]/40 to-[#292B60]/50" />

        <div className="container mx-auto px-4 text-center relative z-20">
          <div
            className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <div className="mb-6 md:mb-8 flex justify-center">
              <div className="relative">
                <img
                  src="https://static.igem.wiki/teams/5575/wikisresource/home/logoprincipal.webp"
                  alt="iGEM BUAP Logo"
                  width={150}
                  height={150}
                  className="md:w-[200px] md:h-[200px] animate-bounce"
                />
                <div className="absolute -inset-4 bg-gradient-to-r from-[#B8C8E8] to-[#292B60] rounded-full opacity-20 blur-xl animate-pulse" />
              </div>
            </div>

            <h1 className="text-3xl md:text-5xl lg:text-7xl font-bold text-[#292B60] mb-4 md:mb-6 leading-tight">
              <span className="bg-gradient-to-r from-[#292B60] to-[#B8C8E8] bg-clip-text text-transparent">
                iGEM BUAP
              </span>
              <br />
              <span className="text-2xl md:text-3xl lg:text-4xl font-normal">Puebla 2025</span>
            </h1>

            <p className="text-lg md:text-xl lg:text-2xl text-[#292B60]/80 mb-6 md:mb-8 max-w-3xl mx-auto leading-relaxed">
              Pioneering synthetic biology solutions for a sustainable future. Join us in our journey to engineer
              biology for the betterment of humanity.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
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
            backgroundImage: `url('./talavera-background.jpg')`,
            backgroundSize: "120%",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />
        {/* Blue Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#B8C8E8]/20 via-transparent to-[#292B60]/15" />
        <div className="container mx-auto px-4">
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
        <div className="container mx-auto px-4">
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

      {/* Team Section */}
      <section id="team" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#292B60] mb-6">Our Team</h2>
            <p className="text-xl text-[#292B60]/80 max-w-3xl mx-auto">
              Meet the brilliant minds behind iGEM BUAP Puebla - a diverse group of students passionate about synthetic
              biology and innovation.
            </p>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-32 h-32 bg-gradient-to-br from-[#B8C8E8] to-[#292B60] rounded-full mb-8">
              <Users className="w-16 h-16 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-[#292B60] mb-4">Multidisciplinary Excellence</h3>
            <p className="text-lg text-[#292B60]/80 max-w-2xl mx-auto mb-8">
              Our team brings together students from biology, engineering, chemistry, and design, creating a perfect
              blend of scientific rigor and creative innovation.
            </p>
            <Button
              variant="outline"
              className="border-[#292B60] text-[#292B60] hover:bg-[#292B60] hover:text-white px-8 py-3 rounded-full bg-transparent"
            >
              Meet Individual Members
            </Button>
          </div>
        </div>
      </section>

      {/* Wetlab Section */}
      <section id="wetlab" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#292B60] mb-6">Wetlab</h2>
            <p className="text-xl text-[#292B60]/80 max-w-3xl mx-auto">
              Our laboratory work and experimental procedures that bring our synthetic biology concepts to life.
            </p>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-32 h-32 bg-gradient-to-br from-[#B8C8E8] to-[#292B60] rounded-full mb-8">
              <Dna className="w-16 h-16 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-[#292B60] mb-4">Laboratory Excellence</h3>
            <p className="text-lg text-[#292B60]/80 max-w-2xl mx-auto mb-8">
              Discover our experimental protocols, results, and the scientific methodology behind our innovative
              solutions.
            </p>
            <Button
              variant="outline"
              className="border-[#292B60] text-[#292B60] hover:bg-[#292B60] hover:text-white px-8 py-3 rounded-full bg-transparent"
            >
              View Lab Results
            </Button>
          </div>
        </div>
      </section>

      {/* Model Section */}
      <section id="model" className="py-20 bg-gradient-to-br from-[#292B60]/20 via-[#FFFAF5] to-[#B8C8E8]/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#292B60] mb-6">Model</h2>
            <p className="text-xl text-[#292B60]/80 max-w-3xl mx-auto">
              Mathematical and computational models that predict and optimize our biological systems.
            </p>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-32 h-32 bg-gradient-to-br from-[#B8C8E8] to-[#292B60] rounded-full mb-8">
              <BookOpen className="w-16 h-16 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-[#292B60] mb-4">Computational Biology</h3>
            <p className="text-lg text-[#292B60]/80 max-w-2xl mx-auto mb-8">
              Explore our mathematical models, simulations, and computational approaches to understanding biological
              systems.
            </p>
            <Button
              variant="outline"
              className="border-[#292B60] text-[#292B60] hover:bg-[#292B60] hover:text-white px-8 py-3 rounded-full bg-transparent"
            >
              Explore Models
            </Button>
          </div>
        </div>
      </section>

      {/* Human Practices Section */}
      <section id="human-practices" className="py-20 bg-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url('./talavera-background.jpg')`,
            backgroundSize: "150%",
            backgroundPosition: "top right",
            backgroundRepeat: "no-repeat",
          }}
        />
        {/* Blue Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-bl from-[#B8C8E8]/15 via-transparent to-[#292B60]/10" />
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#292B60] mb-6">Human Practices</h2>
            <p className="text-2xl text-[#292B60]/90 font-medium mb-4 italic">
              "Biotecnología que respira cultura, ética y compromiso social."
            </p>
            <p className="text-xl text-[#292B60]/80 max-w-4xl mx-auto leading-relaxed">
              Nuestro proyecto nació el 14 de noviembre de 2024, inspirado por el deseo de transformar la curiosidad en
              acción. Creamos soluciones de surfactante pulmonar que no solo resuelven problemas médicos reales, sino
              que tocan vidas y ofrecen alternativas accesibles para nuestra comunidad.
            </p>
          </div>

          {/* Three Pillars */}
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {/* Pilar 1: Educación */}
            <Card className="border-[#B8C8E8] hover:shadow-2xl transition-all duration-300 hover:-translate-y-3 bg-gradient-to-br from-white to-[#FFFAF5]">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#B8C8E8] to-[#292B60] rounded-full mb-4">
                    <BookOpen className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#292B60] mb-4">Educación y Comunicación</h3>
                </div>
                <div className="space-y-4 text-[#292B60]/80">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-sm">Talleres escolares desde primaria hasta preparatoria</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-sm">Extracción de ADN con materiales caseros</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-sm">Cápsulas audiovisuales y contenido digital</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-sm">Charlas sobre biotecnología y ética</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Pilar 2: Impacto Social */}
            <Card className="border-[#B8C8E8] hover:shadow-2xl transition-all duration-300 hover:-translate-y-3 bg-gradient-to-br from-white to-[#FFFAF5]">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#B8C8E8] to-[#292B60] rounded-full mb-4">
                    <Users className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#292B60] mb-4">Impacto Social</h3>
                </div>
                <div className="space-y-4 text-[#292B60]/80">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-sm">Enfoque en patologías del surfactante pulmonar</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-sm">Entrevistas con profesionales médicos</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-sm">Materiales de apoyo para familias</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-sm">Análisis de plataformas de expresión</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Pilar 3: Sustentabilidad */}
            <Card className="border-[#B8C8E8] hover:shadow-2xl transition-all duration-300 hover:-translate-y-3 bg-gradient-to-br from-white to-[#FFFAF5]">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#B8C8E8] to-[#292B60] rounded-full mb-4">
                    <Trophy className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#292B60] mb-4">Sustentabilidad y Bioética</h3>
                </div>
                <div className="space-y-4 text-[#292B60]/80">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-sm">Diseño de bioproductos sostenibles</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-sm">Ciencia colaborativa y acceso abierto</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-sm">Orientación hacia el bienestar común</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-[#B8C8E8] rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-sm">Enfoque libre de derivados animales</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tochtli Section */}
          <div className="bg-gradient-to-r from-[#FFFAF5] to-[#B8C8E8]/20 rounded-3xl p-8 mb-16 border border-[#B8C8E8]/30">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl font-bold text-[#292B60] mb-6">Tochtli: Nuestro Guardián del Aliento</h3>
                <p className="text-lg text-[#292B60]/80 mb-6 leading-relaxed">
                  Desarrollamos la historieta educativa <strong>"Tochtli, el guardián del aliento"</strong>,
                  protagonizada por un teporingo, especie endémica de Puebla. Este personaje sirve como puente cultural
                  entre el conocimiento científico y nuestra identidad local, acercando la biología sintética a las
                  comunidades.
                </p>
                <div className="flex items-center space-x-4 text-[#292B60]/70">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-[#B8C8E8] rounded-full"></div>
                    <span className="text-sm">Identidad cultural</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-[#B8C8E8] rounded-full"></div>
                    <span className="text-sm">Educación accesible</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-[#B8C8E8] rounded-full"></div>
                    <span className="text-sm">Conexión local</span>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <button
                  onClick={() => window.open("/tochtli-story", "_blank")}
                  className="inline-flex items-center justify-center w-40 h-40 bg-gradient-to-br from-[#B8C8E8] to-[#292B60] rounded-full mb-4 shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer group"
                >
                  <span className="text-6xl group-hover:animate-bounce">🐰</span>
                </button>
                <p className="text-[#292B60] font-semibold italic mb-2">
                  "Desde la más pequeña madriguera puede surgir una idea capaz de cambiar el aliento del mundo"
                </p>
                <p className="text-sm text-[#292B60]/60">¡Haz clic en Tochtli para conocer su historia!</p>
              </div>
            </div>
          </div>

          {/* Pulmonary Surfactant Information */}
          <div className="bg-gradient-to-r from-[#B8C8E8]/20 to-[#FFFAF5] rounded-3xl p-8 mb-16 border border-[#B8C8E8]/30 shadow-lg">
            <div className="max-w-4xl mx-auto">
              <h3 className="text-3xl font-bold text-[#292B60] mb-8 text-center">Understanding Pulmonary Surfactant</h3>
              
              <div className="bg-white rounded-2xl p-6 shadow-md mb-6">
                <p className="text-lg text-[#292B60] mb-6 leading-relaxed">
                  Pulmonary surfactant is a complex liquid found in the lungs and is key in the respiration process. Its main function is to reduce surface tension in the alveoli, which are the tiny air balloons in the lungs where gas exchange is produced.
                </p>

                <p className="text-lg text-[#292B60] mb-6 leading-relaxed">
                  Pulmonary surfactant is a mix of lipids and proteins produced in the lungs and secreted in the alveoli. Its structure consisting of:
                </p>

                <div className="mb-6">
                  <div className="bg-[#B8C8E8]/10 rounded-lg p-4 mb-4">
                    <p className="text-lg text-[#292B60] leading-relaxed">
                      <strong>-Phospholipids</strong><br />
                      These are the main components, they are responsible in reducing surface tension in the alveoli. Important examples include phosphatidylcholine (PC) and phosphatidylglycerol (PG)
                    </p>
                  </div>

                  <div className="bg-[#B8C8E8]/10 rounded-lg p-4">
                    <p className="text-lg text-[#292B60] mb-4 leading-relaxed">
                      <strong>-Proteins</strong>
                    </p>

                    <div className="ml-4 space-y-4">
                      <p className="text-lg text-[#292B60] leading-relaxed">
                        <strong>SP-A (Surfactant Protein A):</strong> a hydrophilic protein that regulates the surfactant function. It binds to lipids and other surfactant components, which helps stabilize the surfactant structure and regulate its function. It also has immunomodulating properties and aids in the defense against pathogens
                      </p>

                      <p className="text-lg text-[#292B60] leading-relaxed">
                        <strong>SP-B (Surfactant Protein B):</strong> a hydrophobic protein essential for forming the lipid bilayer on the alveolar surface. It helps stabilize the surfactant structure and reduce surface tension in the alveoli.
                      </p>

                      <p className="text-lg text-[#292B60] leading-relaxed">
                        <strong>SP-C (Surfactant Protein C):</strong> similar to SP-B, it helps stabilize the surfactant structure and reduce surface tension in the alveoli. It can also interact with lipids and other surfactant proteins to regulate their function
                      </p>

                      <p className="text-lg text-[#292B60] leading-relaxed">
                        <strong>SP-D (Surfactant protein D):</strong> a hydrophilic protein with immunomodulating properties that helps defend against pathogens, preventing respiratory infections
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-lg text-[#292B60] mb-6 leading-relaxed">
                  To produce a biosynthetic pulmonary surfactant, we need an expression system to create these key elements. Here's where our hero Pichia pastoris comes in. This super-powerful yeast produces high-quality proteins in large quantities. With this microorganism on our side, we can produce the proteins necessary to maintain healthy, functional lungs. It's time to leverage this expression system in the fight for lung health!
                </p>

                <div className="text-center bg-gradient-to-r from-[#292B60] to-[#B8C8E8] text-white rounded-lg p-6">
                  <p className="text-2xl font-bold">
                    Let's save lungs! 🫁💙
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Future Impact */}
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-[#292B60] mb-8">Proyección Futura</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-[#B8C8E8]/20 hover:shadow-xl transition-all duration-300">
                <div className="text-3xl mb-4">🏥</div>
                <h4 className="font-bold text-[#292B60] mb-2">Salud Pública</h4>
                <p className="text-sm text-[#292B60]/70">
                  Reducir mortalidad neonatal y mejorar tratamientos pulmonares
                </p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-[#B8C8E8]/20 hover:shadow-xl transition-all duration-300">
                <div className="text-3xl mb-4">⚖️</div>
                <h4 className="font-bold text-[#292B60] mb-2">Equidad</h4>
                <p className="text-sm text-[#292B60]/70">Combatir desigualdad en el acceso a la salud</p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-[#B8C8E8]/20 hover:shadow-xl transition-all duration-300">
                <div className="text-3xl mb-4">🇲🇽</div>
                <h4 className="font-bold text-[#292B60] mb-2">Soberanía</h4>
                <p className="text-sm text-[#292B60]/70">Fortalecer la biotecnología nacional</p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-[#B8C8E8]/20 hover:shadow-xl transition-all duration-300">
                <div className="text-3xl mb-4">🌱</div>
                <h4 className="font-bold text-[#292B60] mb-2">Sustentabilidad</h4>
                <p className="text-sm text-[#292B60]/70">Reducir huella ecológica y dependencia animal</p>
              </div>
            </div>
          </div>

          {/* Conclusion */}
          <div className="text-center bg-[#292B60] text-white rounded-3xl p-8">
            <h3 className="text-2xl font-bold mb-4">Nuestra Misión</h3>
            <p className="text-lg leading-relaxed max-w-4xl mx-auto">
              Nuestro enfoque de Human Practices reconoce que la ciencia cobra verdadero sentido cuando se conecta con
              las personas, los territorios y los valores colectivos. El surfactante pulmonar que proponemos no es solo
              un producto; <strong>es un puente entre la innovación y la justicia social.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* Tochtli Modal */}
      {showTochtliModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative">
            <button
              onClick={() => setShowTochtliModal(false)}
              className="absolute top-4 right-4 z-10 bg-[#292B60] text-white rounded-full p-2 hover:bg-[#292B60]/80 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="p-8">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-[#B8C8E8] to-[#292B60] rounded-full mb-4">
                  <span className="text-4xl">🐰</span>
                </div>
                <h2 className="text-3xl font-bold text-[#292B60] mb-2">La Historia de Tochtli</h2>
                <p className="text-lg text-[#292B60]/80 italic">
                  "Cuentan los sabios que, una noche de luna blanca, el volcán soñó con un guardián para el aliento del
                  mundo."
                </p>
              </div>

              <div className="space-y-8">
                {/* Cuadro 1 */}
                <div className="border-[#B8C8E8] bg-gradient-to-br from-[#FFFAF5] to-white rounded-3xl p-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-[#292B60] text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm flex-shrink-0">
                      1
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#292B60] mb-3">El Nacimiento de Tochtli</h3>
                      <p className="text-[#292B60]/80 leading-relaxed">
                        Hace mucho tiempo, entre las faldas del Popocatépetl, nació un conejito llamado Tochtli. Pero no
                        te dejes engañar; no era un conejo cualquiera... su corazón latía al ritmo de la ciencia y la
                        tradición.
                      </p>
                      <div className="mt-4 text-center">
                        <span className="text-6xl">🌋🐰</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Cuadro 2 */}
                <div className="border-[#B8C8E8] bg-gradient-to-br from-white to-[#B8C8E8]/10 rounded-3xl p-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-[#292B60] text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm flex-shrink-0">
                      2
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#292B60] mb-3">El Llamado del Volcán</h3>
                      <p className="text-[#292B60]/80 leading-relaxed">
                        Una noche tranquila a lo lejos escuchó un susurro en el aire proveniente del interior del
                        Popocatépetl. "¡Tochtli!" le gritaba, "el aliento del mundo está en peligro… los pulmones de
                        muchas no pueden respirar por sí solos."
                      </p>
                      <div className="mt-4 text-center">
                        <span className="text-6xl">💨🌙</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Cuadro 3 */}
                <div className="border-[#B8C8E8] bg-gradient-to-br from-[#FFFAF5] to-white rounded-3xl p-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-[#292B60] text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm flex-shrink-0">
                      3
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#292B60] mb-3">Buscando Ayuda</h3>
                      <p className="text-[#292B60]/80 leading-relaxed mb-4">
                        Tochtli sorprendido por esta noticia corrió a buscar ayuda, la cual encontraría en el equipo de
                        iGEM-BUAP.
                      </p>
                      <div className="bg-[#B8C8E8]/20 rounded-lg p-4 mb-4">
                        <p className="font-semibold text-[#292B60]">
                          Tochtli: "¡AYUDA! ¡AYUDA! El aliento de muchas personas está en peligro."
                        </p>
                        <p className="font-semibold text-[#292B60] mt-2">
                          iGEM: "¿Y si pudiéramos crear algo… pero para los pulmones?"
                        </p>
                      </div>
                      <p className="text-[#292B60]/80 leading-relaxed">
                        Es así como todos comenzaron a investigar, entraron a un laboratorio y se pusieron manos a la
                        obra. Así aprendieron sobre el surfactante pulmonar: una mezcla de lípidos y proteínas.
                      </p>
                      <div className="mt-4 text-center">
                        <span className="text-6xl">🔬🧪</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Cuadro 4 */}
                <div className="border-[#B8C8E8] bg-gradient-to-br from-white to-[#B8C8E8]/10 rounded-3xl p-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-[#292B60] text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm flex-shrink-0">
                      4
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#292B60] mb-3">La Solución</h3>
                      <p className="text-[#292B60]/80 leading-relaxed">
                        Es así que desde Puebla para el mundo, con biología sintética, diseñamos una forma de producirlo
                        en el laboratorio. Seguro, funcional. Para que así nadie tenga que sufrir por no poder respirar.
                      </p>
                      <div className="mt-4 text-center">
                        <span className="text-6xl">🌍💙</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-center mt-8 p-6 bg-[#292B60] text-white rounded-2xl">
                <h3 className="text-xl font-bold mb-2">El Legado de Tochtli</h3>
                <p className="leading-relaxed">
                  Y así, Tochtli se convirtió en el guardián del aliento del mundo, recordándonos que desde la más
                  pequeña madriguera puede surgir una idea capaz de cambiar vidas.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-[#292B60] text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Get In Touch</h2>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              Interested in our work? Want to collaborate? We'd love to hear from you!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-6">Connexith Us</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Mail className="w-6 h-6" />
                  <span>igem.buap@example.com</span>
                </div>
                <div className="flex items-center space-x-4">
                  <Github className="w-6 h-6" />
                  <span>github.com/igem-buap</span>
                </div>
                <div className="flex items-center space-x-4">
                  <Instagram className="w-6 h-6" />
                  <span>@igem_buap_puebla</span>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8">
              <h4 className="text-xl font-bold mb-4">Quick Message</h4>
              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 placeholder-white/70 text-white"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 placeholder-white/70 text-white"
                />
                <textarea
                  placeholder="Your Message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 placeholder-white/70 text-white resize-none"
                />
                <Button className="w-full bg-white text-[#292B60] hover:bg-white/90 py-3 rounded-lg font-semibold">
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#292B60] border-t border-white/20 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <img src="https://static.igem.wiki/teams/5575/wikisresource/home/logoprincipal.webp" alt="iGEM BUAP Logo" width={40} height={40} />
              <span className="text-white font-bold">iGEM BUAP Puebla 2024</span>
            </div>
            <p className="text-white/70 text-center md:text-right">
              © 2025 iGEM BUAP Pu
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
