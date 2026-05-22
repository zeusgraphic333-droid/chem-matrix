import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Sparkles, ArrowRight, CheckCircle, XCircle, Trophy } from 'lucide-react';
import { QUIZ_DATA } from '../data/quizData';

gsap.registerPlugin(useGSAP);

export default function TherapeuticQuiz({ subject = 'chemistry', onReturn }: { subject?: 'chemistry' | 'design' | null, onReturn?: () => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const questionRef = useRef<HTMLDivElement>(null);
  const optionsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const explanationRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const questions = QUIZ_DATA[subject || 'chemistry'] || QUIZ_DATA.chemistry;
  const currentQuestion = questions[currentIndex];

  useGSAP(() => {
    // Initial entry animation
    gsap.from(containerRef.current, {
      opacity: 0,
      y: 20,
      duration: 1.5,
      ease: "power2.out"
    });
    
    // Initial progress bar
    gsap.to(progressRef.current, {
      width: `${((currentIndex + 1) / questions.length) * 100}%`,
      duration: 1.5,
      ease: "power2.inOut"
    });
  }, []);

  useGSAP(() => {
    if (showExplanation && explanationRef.current) {
      gsap.fromTo(explanationRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power2.out", onComplete: () => setIsAnimating(false) }
      );

      // Auto-scroll to the bottom to reveal the explanation
      setTimeout(() => {
        if (containerRef.current) {
          containerRef.current.scrollTo({
            top: containerRef.current.scrollHeight,
            behavior: 'smooth'
          });
        }
      }, 100);
    }
  }, [showExplanation]);

  const handleOptionClick = (index: number) => {
    if (isAnimating || selectedOption !== null) return;
    setIsAnimating(true);
    setSelectedOption(index);

    const isCorrect = index === currentQuestion.correctAnswer;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    
    const tl = gsap.timeline({
      onComplete: () => {
        setShowExplanation(true);
      }
    });

    if (isCorrect) {
      tl.to(optionsRef.current[index], {
        scale: 1.05,
        backgroundColor: "rgba(50, 255, 100, 0.15)",
        borderColor: "rgba(50, 255, 100, 0.8)",
        boxShadow: "0 0 40px 15px rgba(50, 255, 100, 0.3)",
        color: "rgba(255, 255, 255, 1)",
        duration: 0.8,
        ease: "back.out(1.5)"
      });
    } else {
      // Fade out wrong answer
      tl.to(optionsRef.current[index], {
        scale: 0.95,
        backgroundColor: "rgba(255, 50, 50, 0.15)",
        borderColor: "rgba(255, 50, 50, 0.8)",
        boxShadow: "0 0 30px 10px rgba(255, 50, 50, 0.2)",
        color: "rgba(255, 255, 255, 0.9)",
        duration: 0.4,
        ease: "power2.inOut"
      }, 0);
      
      // Gently highlight correct answer
      tl.to(optionsRef.current[currentQuestion.correctAnswer], {
        borderColor: "rgba(50, 255, 100, 0.8)",
        boxShadow: "0 0 40px 15px rgba(50, 255, 100, 0.3)",
        backgroundColor: "rgba(50, 255, 100, 0.15)",
        color: "rgba(255, 255, 255, 1)",
        duration: 0.8,
        ease: "power2.inOut"
      }, 0);
    }

    // Fade out unselected/unrelated options
    optionsRef.current.forEach((ref, i) => {
      if (i !== index && i !== currentQuestion.correctAnswer && ref) {
        tl.to(ref, { opacity: 0.3, duration: 0.5, ease: "power2.inOut" }, 0);
      }
    });
  };

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);

    gsap.to(questionRef.current, {
      opacity: 0,
      y: -10,
      duration: 0.8,
      ease: "power2.inOut",
      onComplete: () => {
        if (currentIndex < questions.length - 1) {
          setCurrentIndex(prev => prev + 1);
          setSelectedOption(null);
          setShowExplanation(false);
          
          // Reset styles
          gsap.set(optionsRef.current, { clearProps: "all" });
          
          // Update progress
          gsap.to(progressRef.current, {
            width: `${((currentIndex + 2) / questions.length) * 100}%`,
            duration: 1,
            ease: "power2.inOut"
          });

          gsap.fromTo(questionRef.current,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.8, ease: "power2.inOut", onComplete: () => setIsAnimating(false) }
          );
        } else {
          setIsFinished(true);
          setIsAnimating(false);
        }
      }
    });
  };

  if (isFinished) {
    return (
      <div className="absolute inset-0 z-20 flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm">
        <div className="max-w-xl w-full text-center backdrop-blur-3xl bg-white/10 border border-white/20 p-12 rounded-[2.5rem] shadow-[0_0_50px_rgba(0,0,0,0.5)]">
          <Trophy className="w-20 h-20 text-yellow-400 mx-auto mb-8 opacity-90 drop-shadow-[0_0_20px_rgba(250,204,21,0.6)]" />
          <h2 className="text-3xl sm:text-4xl font-light tracking-wide text-white/90 mb-6">Journey Complete</h2>
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 mb-8 drop-shadow-[0_0_30px_rgba(255,200,150,0.5)]">
            {score} <span className="text-3xl sm:text-4xl text-white/40 font-light">/ {questions.length}</span>
          </h1>
          <p className="text-white/70 font-light leading-relaxed text-lg mb-10">
            You have successfully navigated the ethereal realms of knowledge. Carry this calm inspiration with you.
          </p>
          {onReturn && (
            <button
              onClick={onReturn}
              className="px-8 py-4 rounded-full border border-white/20 bg-white/10 text-white/90 font-light tracking-widest uppercase text-sm hover:bg-white/20 hover:border-white/40 transition-all duration-500 hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]"
            >
              Return to Sanctuary
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="absolute inset-0 z-20 overflow-y-auto overflow-x-hidden scroll-smooth [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-white/10 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-white/20">
      {/* Progress Line */}
      <div className="fixed top-0 left-0 w-full h-[2px] bg-white/10 z-30">
        <div 
          ref={progressRef} 
          className="h-full bg-white/70 shadow-[0_0_10px_rgba(255,255,255,0.8)] w-0"
        />
      </div>

      <div className="relative z-10 min-h-full flex flex-col items-center justify-center py-20 px-4 pb-40">
        <div ref={questionRef} className="w-full max-w-2xl flex flex-col gap-6">
          {/* Question Card */}
          <div className="backdrop-blur-3xl bg-white/10 border border-white/20 p-8 sm:p-10 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            <span className="text-xs font-light tracking-[0.2em] text-white/50 uppercase mb-4 block">
              Reflection {currentIndex + 1} of {questions.length}
            </span>
            <h2 className="text-xl sm:text-2xl font-light tracking-wide text-white/90 leading-relaxed">
              {currentQuestion.question}
            </h2>
          </div>

          {/* Options */}
          <div className="flex flex-col gap-3">
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedOption === index;
              const isCorrectAnswer = index === currentQuestion.correctAnswer;
              const showFeedback = selectedOption !== null;
              
              let buttonStyle = "border-white/20 bg-black/30 backdrop-blur-2xl text-white/90 hover:bg-black/40 drop-shadow-md";
              let Icon = null;
              let iconColor = "";

              if (showFeedback) {
                if (isCorrectAnswer) {
                  buttonStyle = "border-[#32ff64]/80 bg-[#32ff64]/20 backdrop-blur-2xl text-white shadow-[0_0_40px_15px_rgba(50,255,100,0.3)] drop-shadow-md";
                  Icon = CheckCircle;
                  iconColor = "text-[#32ff64] drop-shadow-[0_0_8px_rgba(50,255,100,0.8)]";
                } else if (isSelected && !isCorrectAnswer) {
                  buttonStyle = "border-[#ff3232]/80 bg-[#ff3232]/20 backdrop-blur-2xl text-white/90 shadow-[0_0_30px_10px_rgba(255,50,50,0.2)] drop-shadow-md";
                  Icon = XCircle;
                  iconColor = "text-[#ff3232] drop-shadow-[0_0_8px_rgba(255,50,50,0.8)]";
                } else {
                  buttonStyle = "border-white/10 bg-black/30 backdrop-blur-2xl text-white/50 opacity-30 drop-shadow-md";
                }
              }

              return (
                <button
                  key={index}
                  ref={(el) => { optionsRef.current[index] = el; }}
                  onClick={() => handleOptionClick(index)}
                  disabled={selectedOption !== null}
                  className={`w-full flex items-center justify-between px-4 py-4 sm:px-6 sm:py-5 rounded-2xl border font-light tracking-wide text-sm sm:text-base transition-all duration-700 ${buttonStyle}`}
                >
                  <span className="text-left pr-4">{option}</span>
                  {Icon && <Icon className={`w-6 h-6 flex-shrink-0 ${iconColor}`} />}
                </button>
              );
            })}
          </div>

          {/* Explanation Card */}
          {showExplanation && (
            <div 
              ref={explanationRef}
              className="mt-4 backdrop-blur-3xl bg-white/10 border border-white/20 p-6 sm:p-8 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)]"
            >
              <p className="text-white/90 font-light leading-relaxed mb-6">
                {currentQuestion.explanation}
              </p>
              <button
                onClick={handleNext}
                className="flex items-center gap-3 text-sm font-light tracking-[0.2em] text-white/90 uppercase hover:text-white transition-colors duration-500 group"
              >
                Continue Journey
                <ArrowRight className="w-4 h-4 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-500" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
