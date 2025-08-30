"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ChevronDown,
  Dna,
  Users,
  Trophy,
  BookOpen,
  Mail,
  Github,
  Instagram,
  X,
} from "lucide-react";

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [showTochtliModal, setShowTochtliModal] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#B8C8E8]/40 via-[#FFFAF5] to-[#292B60]/30">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-[#B8C8E8]/20 bg-white/95 shadow-sm backdrop-blur-md">
        <div className="container mx-auto flex items-center justify-between px-4 py-6">
          <div className="flex items-center space-x-3">
            <span className="text-2xl font-bold text-[#292B60]">iGEM BUAP</span>
          </div>
          <div className="hidden space-x-8 md:flex">
            <button
              onClick={() => scrollToSection("home")}
              className="text-lg font-semibold tracking-wide text-[#292B60] transition-colors hover:text-[#B8C8E8]"
            >
              HOME
            </button>
            <button
              onClick={() => scrollToSection("project")}
              className="text-lg font-semibold tracking-wide text-[#292B60] transition-colors hover:text-[#B8C8E8]"
            >
              Project
            </button>
            <button
              onClick={() => scrollToSection("team")}
              className="text-lg font-semibold tracking-wide text-[#292B60] transition-colors hover:text-[#B8C8E8]"
            >
              Team
            </button>
            <button
              onClick={() => scrollToSection("wetlab")}
              className="text-lg font-semibold tracking-wide text-[#292B60] transition-colors hover:text-[#B8C8E8]"
            >
              Wetlab
            </button>
            <button
              onClick={() => scrollToSection("model")}
              className="text-lg font-semibold tracking-wide text-[#292B60] transition-colors hover:text-[#B8C8E8]"
            >
              Model
            </button>
            <button
              onClick={() => scrollToSection("human-practices")}
              className="text-lg font-semibold tracking-wide text-[#292B60] transition-colors hover:text-[#B8C8E8]"
            >
              Human Practices
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button className="p-2 text-[#292B60]">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20"
      >
        {/* Talavera Background */}
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: `url('/talavera-background.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            transform: `translateY(${scrollY * 0.3}px)`,
          }}
        />
        {/* Blue Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#B8C8E8]/60 via-[#FFFAF5]/40 to-[#292B60]/50" />

        <div className="relative z-20 container mx-auto px-4 text-center">
          <div
            className={`transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
          >
            <div className="mb-8 flex justify-center">
              <div className="relative">
                <div className="absolute -inset-4 animate-pulse rounded-full bg-gradient-to-r from-[#B8C8E8] to-[#292B60] opacity-20 blur-xl" />
              </div>
            </div>

            <h1 className="mb-6 text-5xl leading-tight font-bold text-[#292B60] md:text-7xl">
              <span className="bg-gradient-to-r from-[#292B60] to-[#B8C8E8] bg-clip-text text-transparent">
                iGEM BUAP
              </span>
              <br />
              <span className="text-3xl font-normal md:text-4xl">Puebla 2024</span>
            </h1>

            <p className="mx-auto mb-8 max-w-3xl text-xl leading-relaxed text-[#292B60]/80 md:text-2xl">
              Pioneering synthetic biology solutions for a sustainable future. Join us in our
              journey to engineer biology for the betterment of humanity.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                onClick={() => scrollToSection("project")}
                className="rounded-full bg-[#292B60] px-8 py-3 text-lg text-white transition-all duration-300 hover:scale-105 hover:bg-[#292B60]/90 hover:shadow-lg"
              >
                Discover Our Project
              </Button>
              <Button
                onClick={() => scrollToSection("team")}
                variant="outline"
                className="rounded-full border-[#292B60] px-8 py-3 text-lg text-[#292B60] transition-all duration-300 hover:scale-105 hover:bg-[#292B60] hover:text-white"
              >
                Meet the Team
              </Button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 transform animate-bounce">
          <ChevronDown className="h-8 w-8 text-[#292B60]" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative bg-white py-20">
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
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="mb-6 text-4xl font-bold text-[#292B60] md:text-5xl">About iGEM BUAP</h2>
            <p className="mx-auto max-w-3xl text-xl text-[#292B60]/80">
              We are a passionate team of students from Benemérita Universidad Autónoma de Puebla,
              competing in the International Genetically Engineered Machine competition.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <Card className="border-[#B8C8E8] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <CardContent className="p-8 text-center">
                <Dna className="mx-auto mb-4 h-16 w-16 text-[#292B60]" />
                <h3 className="mb-4 text-2xl font-bold text-[#292B60]">Innovation</h3>
                <p className="text-[#292B60]/80">
                  Pushing the boundaries of synthetic biology with cutting-edge research and
                  creative solutions.
                </p>
              </CardContent>
            </Card>

            <Card className="border-[#B8C8E8] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <CardContent className="p-8 text-center">
                <Users className="mx-auto mb-4 h-16 w-16 text-[#292B60]" />
                <h3 className="mb-4 text-2xl font-bold text-[#292B60]">Collaboration</h3>
                <p className="text-[#292B60]/80">
                  Working together across disciplines to tackle complex biological challenges.
                </p>
              </CardContent>
            </Card>

            <Card className="border-[#B8C8E8] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <CardContent className="p-8 text-center">
                <Trophy className="mx-auto mb-4 h-16 w-16 text-[#292B60]" />
                <h3 className="mb-4 text-2xl font-bold text-[#292B60]">Excellence</h3>
                <p className="text-[#292B60]/80">
                  Striving for the highest standards in research, presentation, and scientific
                  integrity.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Project Section */}
      <section
        id="project"
        className="bg-gradient-to-br from-[#B8C8E8]/30 via-[#FFFAF5] to-[#292B60]/20 py-20"
      >
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="mb-6 text-4xl font-bold text-[#292B60] md:text-5xl">Our Project</h2>
            <p className="mx-auto max-w-3xl text-xl text-[#292B60]/80">
              Discover how we're using synthetic biology to address real-world challenges and create
              sustainable solutions for the future.
            </p>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h3 className="mb-6 text-3xl font-bold text-[#292B60]">
                Engineering Biology for Impact
              </h3>
              <p className="mb-6 text-lg leading-relaxed text-[#292B60]/80">
                Our team is developing innovative biotechnological solutions that combine
                traditional knowledge with modern synthetic biology techniques. We focus on creating
                sustainable and accessible technologies that can make a real difference in our
                community and beyond.
              </p>
              <Button className="rounded-full bg-[#292B60] px-6 py-3 text-white hover:bg-[#292B60]/90">
                Learn More About Our Research
              </Button>
            </div>
            <div className="relative">
              <div className="rounded-2xl border border-[#B8C8E8]/20 bg-white p-8 shadow-2xl">
                <div className="flex aspect-video items-center justify-center rounded-xl bg-gradient-to-br from-[#B8C8E8] to-[#292B60]">
                  <BookOpen className="h-24 w-24 text-white" />
                </div>
                <h4 className="mt-4 mb-2 text-xl font-bold text-[#292B60]">Project Highlights</h4>
                <ul className="space-y-2 text-[#292B60]/80">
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
      <section id="team" className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="mb-6 text-4xl font-bold text-[#292B60] md:text-5xl">Our Team</h2>
            <p className="mx-auto max-w-3xl text-xl text-[#292B60]/80">
              Meet the brilliant minds behind iGEM BUAP Puebla - a diverse group of students
              passionate about synthetic biology and innovation.
            </p>
          </div>

          <div className="text-center">
            <div className="mb-8 inline-flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-[#B8C8E8] to-[#292B60]">
              <Users className="h-16 w-16 text-white" />
            </div>
            <h3 className="mb-4 text-2xl font-bold text-[#292B60]">Multidisciplinary Excellence</h3>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-[#292B60]/80">
              Our team brings together students from biology, engineering, chemistry, and design,
              creating a perfect blend of scientific rigor and creative innovation.
            </p>
            <Button
              variant="outline"
              className="rounded-full border-[#292B60] bg-transparent px-8 py-3 text-[#292B60] hover:bg-[#292B60] hover:text-white"
            >
              Meet Individual Members
            </Button>
          </div>
        </div>
      </section>

      {/* Wetlab Section */}
      <section id="wetlab" className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="mb-6 text-4xl font-bold text-[#292B60] md:text-5xl">Wetlab</h2>
            <p className="mx-auto max-w-3xl text-xl text-[#292B60]/80">
              Our laboratory work and experimental procedures that bring our synthetic biology
              concepts to life.
            </p>
          </div>
          <div className="text-center">
            <div className="mb-8 inline-flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-[#B8C8E8] to-[#292B60]">
              <Dna className="h-16 w-16 text-white" />
            </div>
            <h3 className="mb-4 text-2xl font-bold text-[#292B60]">Laboratory Excellence</h3>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-[#292B60]/80">
              Discover our experimental protocols, results, and the scientific methodology behind
              our innovative solutions.
            </p>
            <Button
              variant="outline"
              className="rounded-full border-[#292B60] bg-transparent px-8 py-3 text-[#292B60] hover:bg-[#292B60] hover:text-white"
            >
              View Lab Results
            </Button>
          </div>
        </div>
      </section>

      {/* Model Section */}
      <section
        id="model"
        className="bg-gradient-to-br from-[#292B60]/20 via-[#FFFAF5] to-[#B8C8E8]/30 py-20"
      >
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="mb-6 text-4xl font-bold text-[#292B60] md:text-5xl">Model</h2>
            <p className="mx-auto max-w-3xl text-xl text-[#292B60]/80">
              Mathematical and computational models that predict and optimize our biological
              systems.
            </p>
          </div>
          <div className="text-center">
            <div className="mb-8 inline-flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-[#B8C8E8] to-[#292B60]">
              <BookOpen className="h-16 w-16 text-white" />
            </div>
            <h3 className="mb-4 text-2xl font-bold text-[#292B60]">Computational Biology</h3>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-[#292B60]/80">
              Explore our mathematical models, simulations, and computational approaches to
              understanding biological systems.
            </p>
            <Button
              variant="outline"
              className="rounded-full border-[#292B60] bg-transparent px-8 py-3 text-[#292B60] hover:bg-[#292B60] hover:text-white"
            >
              Explore Models
            </Button>
          </div>
        </div>
      </section>

      {/* Human Practices Section */}
      <section id="human-practices" className="relative overflow-hidden bg-white py-20">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url('/talavera-background.jpg')`,
            backgroundSize: "150%",
            backgroundPosition: "top right",
            backgroundRepeat: "no-repeat",
          }}
        />
        {/* Blue Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-bl from-[#B8C8E8]/15 via-transparent to-[#292B60]/10" />
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-16 text-center">
            <h2 className="mb-6 text-4xl font-bold text-[#292B60] md:text-5xl">Human Practices</h2>
            <p className="mb-4 text-2xl font-medium text-[#292B60]/90 italic">
              "Biotecnología que respira cultura, ética y compromiso social."
            </p>
            <p className="mx-auto max-w-4xl text-xl leading-relaxed text-[#292B60]/80">
              Nuestro proyecto nació el 14 de noviembre de 2024, inspirado por el deseo de
              transformar la curiosidad en acción. Creamos soluciones de surfactante pulmonar que no
              solo resuelven problemas médicos reales, sino que tocan vidas y ofrecen alternativas
              accesibles para nuestra comunidad.
            </p>
          </div>

          {/* Three Pillars */}
          <div className="mb-16 grid gap-8 lg:grid-cols-3">
            {/* Pilar 1: Educación */}
            <Card className="border-[#B8C8E8] bg-gradient-to-br from-white to-[#FFFAF5] transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl">
              <CardContent className="p-8">
                <div className="mb-6 text-center">
                  <div className="mb-4 inline-flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#B8C8E8] to-[#292B60]">
                    <BookOpen className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="mb-4 text-2xl font-bold text-[#292B60]">
                    Educación y Comunicación
                  </h3>
                </div>
                <div className="space-y-4 text-[#292B60]/80">
                  <div className="flex items-start space-x-3">
                    <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                    <p className="text-sm">Talleres escolares desde primaria hasta preparatoria</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                    <p className="text-sm">Extracción de ADN con materiales caseros</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                    <p className="text-sm">Cápsulas audiovisuales y contenido digital</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                    <p className="text-sm">Charlas sobre biotecnología y ética</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Pilar 2: Impacto Social */}
            <Card className="border-[#B8C8E8] bg-gradient-to-br from-white to-[#FFFAF5] transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl">
              <CardContent className="p-8">
                <div className="mb-6 text-center">
                  <div className="mb-4 inline-flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#B8C8E8] to-[#292B60]">
                    <Users className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="mb-4 text-2xl font-bold text-[#292B60]">Impacto Social</h3>
                </div>
                <div className="space-y-4 text-[#292B60]/80">
                  <div className="flex items-start space-x-3">
                    <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                    <p className="text-sm">Enfoque en patologías del surfactante pulmonar</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                    <p className="text-sm">Entrevistas con profesionales médicos</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                    <p className="text-sm">Materiales de apoyo para familias</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                    <p className="text-sm">Análisis de plataformas de expresión</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Pilar 3: Sustentabilidad */}
            <Card className="border-[#B8C8E8] bg-gradient-to-br from-white to-[#FFFAF5] transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl">
              <CardContent className="p-8">
                <div className="mb-6 text-center">
                  <div className="mb-4 inline-flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#B8C8E8] to-[#292B60]">
                    <Trophy className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="mb-4 text-2xl font-bold text-[#292B60]">
                    Sustentabilidad y Bioética
                  </h3>
                </div>
                <div className="space-y-4 text-[#292B60]/80">
                  <div className="flex items-start space-x-3">
                    <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                    <p className="text-sm">Diseño de bioproductos sostenibles</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                    <p className="text-sm">Ciencia colaborativa y acceso abierto</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                    <p className="text-sm">Orientación hacia el bienestar común</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                    <p className="text-sm">Enfoque libre de derivados animales</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tochtli Section */}
          <div className="mb-16 rounded-3xl border border-[#B8C8E8]/30 bg-gradient-to-r from-[#FFFAF5] to-[#B8C8E8]/20 p-8">
            <div className="grid items-center gap-8 lg:grid-cols-2">
              <div>
                <h3 className="mb-6 text-3xl font-bold text-[#292B60]">
                  Tochtli: Nuestro Guardián del Aliento
                </h3>
                <p className="mb-6 text-lg leading-relaxed text-[#292B60]/80">
                  Desarrollamos la historieta educativa{" "}
                  <strong>"Tochtli, el guardián del aliento"</strong>, protagonizada por un
                  teporingo, especie endémica de Puebla. Este personaje sirve como puente cultural
                  entre el conocimiento científico y nuestra identidad local, acercando la biología
                  sintética a las comunidades.
                </p>
                <div className="flex items-center space-x-4 text-[#292B60]/70">
                  <div className="flex items-center space-x-2">
                    <div className="h-3 w-3 rounded-full bg-[#B8C8E8]"></div>
                    <span className="text-sm">Identidad cultural</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="h-3 w-3 rounded-full bg-[#B8C8E8]"></div>
                    <span className="text-sm">Educación accesible</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="h-3 w-3 rounded-full bg-[#B8C8E8]"></div>
                    <span className="text-sm">Conexión local</span>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <button
                  onClick={() => window.open("/tochtli-story", "_blank")}
                  className="group mb-4 inline-flex h-40 w-40 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-[#B8C8E8] to-[#292B60] shadow-2xl transition-all duration-300 hover:scale-105"
                >
                  <span className="text-6xl group-hover:animate-bounce">🐰</span>
                </button>
                <p className="mb-2 font-semibold text-[#292B60] italic">
                  "Desde la más pequeña madriguera puede surgir una idea capaz de cambiar el aliento
                  del mundo"
                </p>
                <p className="text-sm text-[#292B60]/60">
                  ¡Haz clic en Tochtli para conocer su historia!
                </p>
              </div>
            </div>
          </div>

          {/* Future Impact */}
          <div className="mb-16 text-center">
            <h3 className="mb-8 text-3xl font-bold text-[#292B60]">Proyección Futura</h3>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-[#B8C8E8]/20 bg-white p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
                <div className="mb-4 text-3xl">🏥</div>
                <h4 className="mb-2 font-bold text-[#292B60]">Salud Pública</h4>
                <p className="text-sm text-[#292B60]/70">
                  Reducir mortalidad neonatal y mejorar tratamientos pulmonares
                </p>
              </div>
              <div className="rounded-2xl border border-[#B8C8E8]/20 bg-white p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
                <div className="mb-4 text-3xl">⚖️</div>
                <h4 className="mb-2 font-bold text-[#292B60]">Equidad</h4>
                <p className="text-sm text-[#292B60]/70">
                  Combatir desigualdad en el acceso a la salud
                </p>
              </div>
              <div className="rounded-2xl border border-[#B8C8E8]/20 bg-white p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
                <div className="mb-4 text-3xl">🇲🇽</div>
                <h4 className="mb-2 font-bold text-[#292B60]">Soberanía</h4>
                <p className="text-sm text-[#292B60]/70">Fortalecer la biotecnología nacional</p>
              </div>
              <div className="rounded-2xl border border-[#B8C8E8]/20 bg-white p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
                <div className="mb-4 text-3xl">🌱</div>
                <h4 className="mb-2 font-bold text-[#292B60]">Sustentabilidad</h4>
                <p className="text-sm text-[#292B60]/70">
                  Reducir huella ecológica y dependencia animal
                </p>
              </div>
            </div>
          </div>

          {/* Conclusion */}
          <div className="rounded-3xl bg-[#292B60] p-8 text-center text-white">
            <h3 className="mb-4 text-2xl font-bold">Nuestra Misión</h3>
            <p className="mx-auto max-w-4xl text-lg leading-relaxed">
              Nuestro enfoque de Human Practices reconoce que la ciencia cobra verdadero sentido
              cuando se conecta con las personas, los territorios y los valores colectivos. El
              surfactante pulmonar que proponemos no es solo un producto;{" "}
              <strong>es un puente entre la innovación y la justicia social.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* Tochtli Modal */}
      {showTochtliModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white">
            <button
              onClick={() => setShowTochtliModal(false)}
              className="absolute top-4 right-4 z-10 rounded-full bg-[#292B60] p-2 text-white transition-colors hover:bg-[#292B60]/80"
            >
              <X className="h-6 w-6" />
            </button>

            <div className="p-8">
              <div className="mb-8 text-center">
                <div className="mb-4 inline-flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#B8C8E8] to-[#292B60]">
                  <span className="text-4xl">🐰</span>
                </div>
                <h2 className="mb-2 text-3xl font-bold text-[#292B60]">La Historia de Tochtli</h2>
                <p className="text-lg text-[#292B60]/80 italic">
                  "Cuentan los sabios que, una noche de luna blanca, el volcán soñó con un guardián
                  para el aliento del mundo."
                </p>
              </div>

              <div className="space-y-8">
                {/* Cuadro 1 */}
                <div className="rounded-3xl border-[#B8C8E8] bg-gradient-to-br from-[#FFFAF5] to-white p-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#292B60] text-sm font-bold text-white">
                      1
                    </div>
                    <div>
                      <h3 className="mb-3 text-xl font-bold text-[#292B60]">
                        El Nacimiento de Tochtli
                      </h3>
                      <p className="leading-relaxed text-[#292B60]/80">
                        Hace mucho tiempo, entre las faldas del Popocatépetl, nació un conejito
                        llamado Tochtli. Pero no te dejes engañar; no era un conejo cualquiera... su
                        corazón latía al ritmo de la ciencia y la tradición.
                      </p>
                      <div className="mt-4 text-center">
                        <span className="text-6xl">🌋🐰</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Cuadro 2 */}
                <div className="rounded-3xl border-[#B8C8E8] bg-gradient-to-br from-white to-[#B8C8E8]/10 p-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#292B60] text-sm font-bold text-white">
                      2
                    </div>
                    <div>
                      <h3 className="mb-3 text-xl font-bold text-[#292B60]">
                        El Llamado del Volcán
                      </h3>
                      <p className="leading-relaxed text-[#292B60]/80">
                        Una noche tranquila a lo lejos escuchó un susurro en el aire proveniente del
                        interior del Popocatépetl. "¡Tochtli!" le gritaba, "el aliento del mundo
                        está en peligro… los pulmones de muchas no pueden respirar por sí solos."
                      </p>
                      <div className="mt-4 text-center">
                        <span className="text-6xl">💨🌙</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Cuadro 3 */}
                <div className="rounded-3xl border-[#B8C8E8] bg-gradient-to-br from-[#FFFAF5] to-white p-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#292B60] text-sm font-bold text-white">
                      3
                    </div>
                    <div>
                      <h3 className="mb-3 text-xl font-bold text-[#292B60]">Buscando Ayuda</h3>
                      <p className="mb-4 leading-relaxed text-[#292B60]/80">
                        Tochtli sorprendido por esta noticia corrió a buscar ayuda, la cual
                        encontraría en el equipo de iGEM-BUAP.
                      </p>
                      <div className="mb-4 rounded-lg bg-[#B8C8E8]/20 p-4">
                        <p className="font-semibold text-[#292B60]">
                          Tochtli: "¡AYUDA! ¡AYUDA! El aliento de muchas personas está en peligro."
                        </p>
                        <p className="mt-2 font-semibold text-[#292B60]">
                          iGEM: "¿Y si pudiéramos crear algo… pero para los pulmones?"
                        </p>
                      </div>
                      <p className="leading-relaxed text-[#292B60]/80">
                        Es así como todos comenzaron a investigar, entraron a un laboratorio y se
                        pusieron manos a la obra. Así aprendieron sobre el surfactante pulmonar: una
                        mezcla de lípidos y proteínas.
                      </p>
                      <div className="mt-4 text-center">
                        <span className="text-6xl">🔬🧪</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Cuadro 4 */}
                <div className="rounded-3xl border-[#B8C8E8] bg-gradient-to-br from-white to-[#B8C8E8]/10 p-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#292B60] text-sm font-bold text-white">
                      4
                    </div>
                    <div>
                      <h3 className="mb-3 text-xl font-bold text-[#292B60]">La Solución</h3>
                      <p className="leading-relaxed text-[#292B60]/80">
                        Es así que desde Puebla para el mundo, con biología sintética, diseñamos una
                        forma de producirlo en el laboratorio. Seguro, funcional. Para que así nadie
                        tenga que sufrir por no poder respirar.
                      </p>
                      <div className="mt-4 text-center">
                        <span className="text-6xl">🌍💙</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-2xl bg-[#292B60] p-6 text-center text-white">
                <h3 className="mb-2 text-xl font-bold">El Legado de Tochtli</h3>
                <p className="leading-relaxed">
                  Y así, Tochtli se convirtió en el guardián del aliento del mundo, recordándonos
                  que desde la más pequeña madriguera puede surgir una idea capaz de cambiar vidas.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contact Section */}
      <section id="contact" className="bg-[#292B60] py-20 text-white">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="mb-6 text-4xl font-bold md:text-5xl">Get In Touch</h2>
            <p className="mx-auto max-w-3xl text-xl opacity-90">
              Interested in our work? Want to collaborate? We'd love to hear from you!
            </p>
          </div>

          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <h3 className="mb-6 text-2xl font-bold">Connect With Us</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Mail className="h-6 w-6" />
                  <span>igem.buap@example.com</span>
                </div>
                <div className="flex items-center space-x-4">
                  <Github className="h-6 w-6" />
                  <span>github.com/igem-buap</span>
                </div>
                <div className="flex items-center space-x-4">
                  <Instagram className="h-6 w-6" />
                  <span>@igem_buap_puebla</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white/10 p-8 backdrop-blur-md">
              <h4 className="mb-4 text-xl font-bold">Quick Message</h4>
              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full rounded-lg border border-white/30 bg-white/20 px-4 py-3 text-white placeholder-white/70"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full rounded-lg border border-white/30 bg-white/20 px-4 py-3 text-white placeholder-white/70"
                />
                <textarea
                  placeholder="Your Message"
                  rows={4}
                  className="w-full resize-none rounded-lg border border-white/30 bg-white/20 px-4 py-3 text-white placeholder-white/70"
                />
                <Button className="w-full rounded-lg bg-white py-3 font-semibold text-[#292B60] hover:bg-white/90">
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/20 bg-[#292B60] py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-between md:flex-row">
            <div className="mb-4 flex items-center space-x-3 md:mb-0">
              <img src="/igem-buap-logo.png" alt="iGEM BUAP Logo" width={40} height={40} />
              <span className="font-bold text-white">iGEM BUAP Puebla 2024</span>
            </div>
            <p className="text-center text-white/70 md:text-right">
              © 2024 iGEM BUAP Puebla. Engineering biology for a better tomorrow.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
