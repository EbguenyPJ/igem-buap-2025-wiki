import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Users, Trophy } from "lucide-react";
import tochtliImg from "@/assets/images/hp-images/tochtli.png";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export function Overview() {
  const navigate = useNavigate();
  useEffect(() => {
    const mainEl = document.querySelector("main") as HTMLElement | null;
    if (!mainEl) return;
    const removedClasses: string[] = [];
    ["h-screen", "items-center", "justify-center"].forEach(cls => {
      if (mainEl.classList.contains(cls)) {
        mainEl.classList.remove(cls);
        removedClasses.push(cls);
      }
    });
    const prev = {
      height: mainEl.style.height,
      alignItems: mainEl.style.alignItems,
      justifyContent: mainEl.style.justifyContent,
    };
    mainEl.style.height = "auto";
    mainEl.style.alignItems = "stretch";
    mainEl.style.justifyContent = "flex-start";
    return () => {
      removedClasses.forEach(c => mainEl.classList.add(c));
      mainEl.style.height = prev.height;
      mainEl.style.alignItems = prev.alignItems;
      mainEl.style.justifyContent = prev.justifyContent;
    };
  }, []);
  return (
    <div className="font-nunito bg-white">
      {/* Main Content Container */}
      <div className="w-full bg-white px-4 py-8">
        {/* Header Section */}
        <div className="mb-16 text-center">
          <h1 className="mb-6 text-4xl font-bold text-[#292B60] md:text-5xl">Human Practices</h1>
          <p className="mb-4 text-xl font-medium text-[#292B60]/90 italic md:text-2xl">
            "Biotechnology that breathes culture, ethics and social commitment."
          </p>
          <p className="mx-auto max-w-4xl text-lg leading-relaxed text-[#292B60]/80">
            Our project was born on November 14, 2024, inspired by the desire to transform curiosity
            into action. We create pulmonary surfactant solutions that not only solve real medical
            problems, but also touch lives and offer accessible alternatives for our community.
          </p>
        </div>

        {/* Three Pillars Cards */}
        <div className="mb-16 grid gap-8 lg:grid-cols-3">
          {/* Pillar 1: Education */}
          <Card
            className="group h-80 cursor-pointer border-[#B8C8E8] bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            onClick={() => navigate("/education")}
          >
            <CardContent className="flex h-full flex-col p-6">
              <div className="mb-4 text-center">
                <div className="mb-3 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#1d2f57] to-[#2d4f77] to-white transition-transform duration-300 group-hover:scale-110">
                  <BookOpen className="h-8 w-8 text-white" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-[#292B60] transition-colors group-hover:text-[#1e2a5e]">
                  Education and Communication
                </h3>
              </div>
              <div className="flex-1 space-y-3 text-center text-[#292B60]/80">
                <div className="flex items-center justify-center space-x-3">
                  <div className="h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                  <p className="text-sm">School workshops from elementary to high school</p>
                </div>
                <div className="flex items-center justify-center space-x-3">
                  <div className="h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                  <p className="text-sm">DNA extraction with household materials</p>
                </div>
                <div className="flex items-center justify-center space-x-3">
                  <div className="h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                  <p className="text-sm">Audiovisual capsules and digital content</p>
                </div>
                <div className="flex items-center justify-center space-x-3">
                  <div className="h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                  <p className="text-sm">Talks about biotechnology and ethics</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Pillar 2: History */}
          <Card
            className="group h-80 cursor-pointer border-[#B8C8E8] bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            onClick={() => navigate("/history")}
          >
            <CardContent className="flex h-full flex-col p-6">
              <div className="mb-4 text-center">
                <div className="mb-3 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#1d2f57] to-[#2d4f77] to-white transition-transform duration-300 group-hover:scale-110">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-[#292B60] transition-colors group-hover:text-[#1e2a5e]">
                  History
                </h3>
              </div>
              <div className="flex-1 space-y-3 text-center text-[#292B60]/80">
                <div className="flex items-center justify-center space-x-3">
                  <div className="h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                  <p className="text-sm">The birth of a scientific dream</p>
                </div>
                <div className="flex items-center justify-center space-x-3">
                  <div className="h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                  <p className="text-sm">The search for a medical purpose</p>
                </div>
                <div className="flex items-center justify-center space-x-3">
                  <div className="h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                  <p className="text-sm">Support materials for families</p>
                </div>
                <div className="flex items-center justify-center space-x-3">
                  <div className="h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                  <p className="text-sm">Analysis of expression platforms</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Pillar 3: About Us */}
          <Card
            className="group h-80 cursor-pointer border-[#B8C8E8] bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            onClick={() => navigate("/us")}
          >
            <CardContent className="flex h-full flex-col p-6">
              <div className="mb-4 text-center">
                <div className="mb-3 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#1d2f57] to-[#2d4f77] to-white transition-transform duration-300 group-hover:scale-110">
                  <Trophy className="h-8 w-8 text-white" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-[#292B60] transition-colors group-hover:text-[#1e2a5e]">
                  About Us
                </h3>
              </div>
              <div className="flex-1 space-y-3 text-center text-[#292B60]/80">
                <div className="flex items-center justify-center space-x-3">
                  <div className="h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                  <p className="text-sm">Design of sustainable bioproducts</p>
                </div>
                <div className="flex items-center justify-center space-x-3">
                  <div className="h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                  <p className="text-sm">Collaborative science and open access</p>
                </div>
                <div className="flex items-center justify-center space-x-3">
                  <div className="h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                  <p className="text-sm">Orientation toward the common good</p>
                </div>
                <div className="flex items-center justify-center space-x-3">
                  <div className="h-2 w-2 flex-shrink-0 rounded-full bg-[#B8C8E8]"></div>
                  <p className="text-sm">Animal-derivative-free approach</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tochtli Section */}
        <div className="mb-16 rounded-3xl border border-[#B8C8E8]/30 bg-white p-8">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <h3 className="mb-6 text-3xl font-bold text-[#292B60]">
                Tochtli: Our Guardian of Breath
              </h3>
              <p className="mb-6 text-lg leading-relaxed text-[#292B60]/80">
                We developed the educational comic{" "}
                <strong>"Tochtli, the Guardian of Breath"</strong>, starring a teporingo, an endemic
                rabbit species from Puebla. This character serves as a cultural bridge between
                scientific knowledge and our local identity, bringing synthetic biology closer to
                communities.
              </p>
              <div className="flex flex-wrap items-center gap-4 text-[#292B60]/70">
                <div className="flex items-center space-x-2">
                  <div className="h-3 w-3 rounded-full bg-[#B8C8E8]"></div>
                  <span className="text-sm">Cultural identity</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="h-3 w-3 rounded-full bg-[#B8C8E8]"></div>
                  <span className="text-sm">Accessible education</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="h-3 w-3 rounded-full bg-[#B8C8E8]"></div>
                  <span className="text-sm">Local connection</span>
                </div>
              </div>
            </div>
            <div className="text-center">
              <button
                onClick={() => {
                  window.location.href = `${import.meta.env.BASE_URL}tochtli-story/book-style`;
                }}
                className="group mb-4 inline-flex h-40 w-40 cursor-pointer items-center justify-center rounded-full transition-all duration-300 hover:scale-105"
              >
                <img
                  src={tochtliImg}
                  alt="Tochtli"
                  className="h-36 w-36 object-contain drop-shadow-lg group-hover:animate-bounce"
                />
              </button>
              <p className="mx-auto mb-2 max-w-sm font-semibold text-[#292B60] italic">
                "From the smallest burrow, an idea can arise that changes the world's breath"
              </p>
              <p className="text-sm text-[#292B60]/60">Click on Tochtli to learn his story!</p>
            </div>
          </div>
        </div>

        {/* Video Section */}
        <div className="rounded-3xl border border-[#B8C8E8]/30 bg-gradient-to-tl from-[#1d2f57]/15 to-white p-8">
          <div className="mb-8 text-center">
            <h3 className="mb-4 text-3xl font-bold text-[#292B60]">Our Impact in Action</h3>
            <p className="mx-auto max-w-3xl text-lg leading-relaxed">
              Discover how we are transforming biotechnology and creating meaningful connections
              between science and our Puebla community through this short film.
            </p>
          </div>

          <div className="relative mx-auto max-w-4xl">
            <div className="aspect-video overflow-hidden rounded-2xl border border-[#B8C8E8]/30 bg-white shadow-2xl">
              <iframe
                className="h-full w-full rounded-2xl"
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
              <p className="text-sm italic">
                "Biotechnology that breathes culture, ethics, and social commitment" - A journey
                through our project
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
