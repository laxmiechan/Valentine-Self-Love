
import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { AppStage, Mood, UserAnswers } from './types';
import { QUOTES } from './constants';
import Envelope from './components/Envelope';
import AvoidButton from './components/AvoidButton';

const App: React.FC = () => {
  const [stage, setStage] = useState<AppStage>(AppStage.START);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<UserAnswers>({ gender: '', hair: '', preference: '' });
  const [randomQuote, setRandomQuote] = useState('');
  const [showConfetti, setShowConfetti] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [affirmation, setAffirmation] = useState('');
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * QUOTES.length);
    setRandomQuote(QUOTES[randomIndex].text);
  }, []);

  const questions = [
    {
      id: 'gender',
      text: 'Kamu laki-laki atau perempuan?',
      options: ['Laki-laki', 'Perempuan'],
      icons: ['👦', '👧']
    },
    {
      id: 'hair',
      text: 'Gaya rambut kamu sekarang?',
      options: ['Panjang', 'Pendek'],
      icons: ['💇‍♀️', '💇‍♂️']
    },
    {
      id: 'preference',
      text: 'Hari ini lagi pengen...',
      options: ['Sendiri dulu', 'Ditemani'],
      icons: ['☕', '🤝']
    }
  ];

  const handleStart = () => {
    setStage(AppStage.QUESTIONS);
  };

  const handleAnswer = (value: string) => {
    const currentKey = questions[questionIndex].id as keyof UserAnswers;
    setAnswers(prev => ({ ...prev, [currentKey]: value }));

    if (questionIndex < questions.length - 1) {
      setQuestionIndex(prev => prev + 1);
    } else {
      setStage(AppStage.ENVELOPE);
    }
  };

  const handleEnvelopeOpen = () => {
    setStage(AppStage.REVEAL);
    setShowConfetti(true);
  };

  const generateAffirmation = async (mood: Mood) => {
    setSelectedMood(mood);
    setAiLoading(true);
    setStage(AppStage.AFFIRMATION);
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `User info: Gender: ${answers.gender}, Rambut: ${answers.hair}, Sedang ingin: ${answers.preference}. Mood saat ini: ${mood}.
        Berikan satu kalimat pujian/afirmasi diri dalam Bahasa Indonesia yang sangat hangat dan puitis. 
        Mulai dengan pujian fisik singkat (misal: "Si tampan/cantik berambut ${answers.hair}"), lalu sambungkan dengan pesan self-love yang relevan dengan keinginan mereka (${answers.preference}). 
        Gunakan gaya bahasa teman akrab, tidak kaku. Maksimal 18 kata.`,
      });
      setAffirmation(response.text || "Kamu berharga, apa pun yang kamu rasakan saat ini.");
    } catch (error) {
      console.error(error);
      setAffirmation("Terima kasih sudah bertahan sejauh ini. Kamu hebat.");
    } finally {
      setAiLoading(false);
    }
  };

  const handleReset = () => {
    setStage(AppStage.START);
    setQuestionIndex(0);
    setAnswers({ gender: '', hair: '', preference: '' });
    setShowConfetti(false);
    setAffirmation('');
    setSelectedMood(null);
    const randomIndex = Math.floor(Math.random() * QUOTES.length);
    setRandomQuote(QUOTES[randomIndex].text);
  };

  return (
    <div className="h-[100dvh] w-full flex flex-col items-center justify-center p-4 bg-[#fffafa] relative overflow-hidden transition-colors duration-1000 select-none">
      
      {/* Background Decor */}
      <div className="absolute top-[-5%] left-[-5%] w-40 h-40 bg-rose-100/50 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-[-5%] right-[-5%] w-56 h-56 bg-orange-100/40 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }}></div>

      <main className="max-w-md w-full h-full flex flex-col items-center justify-center z-10 py-6">
        
        {stage === AppStage.START && (
          <div className="animate-in fade-in zoom-in duration-700 flex flex-col items-center text-center">
            <div className="mb-6 flex justify-center text-6xl animate-float">💝</div>
            <h1 className="text-3xl font-serif font-bold text-rose-800 mb-4 leading-tight">
              Halo, <span className="italic underline decoration-rose-200">Kamu.</span>
            </h1>
            <p className="text-rose-600/70 text-base mb-10 leading-relaxed font-light px-8">
              Boleh aku kenalan sebentar sebelum kasih kejutan kecil?
            </p>
            <button onClick={handleStart} className="w-56 px-8 py-3 bg-rose-500 hover:bg-rose-600 text-white rounded-full font-bold text-base shadow-xl shadow-rose-200 transition-all hover:scale-105 active:scale-95">
              Boleh! ✨
            </button>
          </div>
        )}

        {stage === AppStage.QUESTIONS && (
          <div key={questionIndex} className="animate-in fade-in slide-in-from-right-10 duration-500 flex flex-col items-center w-full text-center">
            <span className="text-xs text-rose-300 font-bold tracking-widest uppercase mb-2">Tanya Sebentar ({questionIndex + 1}/{questions.length})</span>
            <h2 className="text-2xl font-serif text-rose-800 mb-10 px-4 leading-snug">{questions[questionIndex].text}</h2>
            
            <div className="flex flex-col gap-4 w-full max-w-[240px]">
              {questions[questionIndex].options.map((option, idx) => (
                <button
                  key={option}
                  onClick={() => handleAnswer(option)}
                  className="group flex items-center justify-between px-6 py-4 bg-white border border-rose-100 rounded-2xl text-rose-700 font-medium shadow-sm hover:border-rose-400 hover:bg-rose-50 transition-all active:scale-95"
                >
                  <span className="text-lg">{questions[questionIndex].icons[idx]}</span>
                  <span>{option}</span>
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {stage === AppStage.ENVELOPE && (
          <div className="animate-in fade-in slide-in-from-bottom-10 duration-700 flex flex-col items-center justify-center w-full">
            <h2 className="text-xl font-serif text-rose-800 mb-12 italic text-center">Terima kasih sudah jujur...<br/>Ini sesuatu untukmu.</h2>
            <Envelope isOpen={false} onOpen={handleEnvelopeOpen} message={randomQuote} />
          </div>
        )}

        {stage === AppStage.REVEAL && (
          <div className="animate-in fade-in zoom-in duration-700 flex flex-col items-center justify-center w-full h-full">
            <Envelope isOpen={true} onOpen={() => {}} message={randomQuote} />
            
            <div className="mt-8 space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500 fill-mode-both w-full max-w-[280px]">
              <div className="text-center">
                <h3 className="text-base font-semibold text-rose-800">Cukup? Masih ada lagi...</h3>
                <p className="text-[11px] text-rose-400">Pilih mood kamu agar pesan makin personal:</p>
              </div>
              
              <div className="grid grid-cols-2 gap-2 w-full">
                {(['Lelah', 'Senang', 'Insecure', 'Semangat'] as Mood[]).map((mood) => (
                  <button
                    key={mood}
                    onClick={() => generateAffirmation(mood)}
                    className="px-2 py-3 rounded-xl border border-rose-50 bg-white/60 text-rose-600 text-[13px] font-medium hover:bg-rose-50 hover:border-rose-200 transition-all active:scale-95 shadow-sm backdrop-blur-sm"
                  >
                    {mood === 'Lelah' && '😴 '}
                    {mood === 'Senang' && '😊 '}
                    {mood === 'Insecure' && '🥺 '}
                    {mood === 'Semangat' && '🔥 '}
                    {mood}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {stage === AppStage.AFFIRMATION && (
          <div className="animate-in fade-in zoom-in duration-700 w-full px-2 flex flex-col items-center">
             <div className="bg-white/90 backdrop-blur-md border border-rose-50 p-6 rounded-[2.5rem] shadow-2xl relative max-w-sm w-full mx-auto">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-rose-500 text-white text-[10px] px-4 py-1.5 rounded-full font-bold uppercase tracking-widest whitespace-nowrap shadow-lg">
                  Special For You
                </div>
                
                {aiLoading ? (
                  <div className="py-10 flex flex-col items-center gap-4">
                    <div className="w-8 h-8 border-3 border-rose-100 border-t-rose-500 rounded-full animate-spin"></div>
                    <p className="text-rose-400 italic text-sm">Merangkai kata manis...</p>
                  </div>
                ) : (
                  <div className="space-y-6 text-center py-2">
                    <p className="text-xl md:text-2xl font-serif text-rose-900 leading-relaxed italic">
                      "{affirmation}"
                    </p>
                    <div className="pt-2">
                       <button onClick={handleReset} className="w-full py-3 bg-rose-500 text-white rounded-2xl font-bold text-sm hover:bg-rose-600 shadow-lg shadow-rose-100 transition-all active:scale-95">
                        Mulai dari Awal 💝
                      </button>
                      <button onClick={() => setStage(AppStage.REVEAL)} className="mt-4 text-rose-400 text-[11px] hover:underline font-medium uppercase tracking-wide">
                        Ganti Mood
                      </button>
                    </div>
                  </div>
                )}
             </div>
          </div>
        )}

      </main>

      {/* Decoration */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute text-xl animate-bounce"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
                opacity: 0.15
              }}
            >
              {['🌸', '✨', '💖', '⭐'][Math.floor(Math.random() * 4)]}
            </div>
          ))}
        </div>
      )}

      <footer className="absolute bottom-4 left-0 right-0 text-center opacity-30 pointer-events-none">
        <p className="text-rose-400 text-[8px] tracking-[0.4em] uppercase font-bold">
          Love Yourself First • 2025
        </p>
      </footer>
    </div>
  );
};

export default App;
