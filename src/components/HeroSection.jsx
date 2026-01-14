import { ArrowBigDownIcon, ArrowDown } from "lucide-react";
import React from "react";

const HeroSection = () => {
  return (
    <section
      id="Home"
      className="relative min-h-screen flex flex-col items-center justify-center px-4"
    >
      <div className="container  max-w-4xl mx-auto text-center z-10">
        <div className="space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            <span className="opacity-0 animate-fade-in-delay-1 "> Hi I am</span>

            <span className="opacity-0 text-primary animate-fade-in-delay-2">
              {" "}
              Rohit
            </span>
            <span className="opacity-0 text-glow animate-fade-in-delay-3">
              {" "}
              kumar
            </span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-2-2xl mx-auto opacity-0 animate-fade-in-delay-4">
            I design and develop impactful web experiences with modern
            technologies. Specializing in front-end development , I create
            interfaces that look great and work flawlessly.
          </p>
          <div className="opacity-0 py-4 animate-fade-in-delay-5">
            <a href="#Projects" className="cosmic cosmic-button">
              view my work
            </a>
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
      <span>Scroll</span>
      <ArrowDown className="h-5 w-5 text-primary"/>
      </div>
    </section>
  );
};

export default HeroSection;
