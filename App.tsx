
import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { AppStage, Mood } from './types';
import { QUOTES } from './constants';
import Envelope from './components/Envelope';
import AvoidButton from './components/AvoidButton';

const App: React.FC = () => {
  const [stage, setStage] = useState<AppStage>(AppStage.QUESTION);
  const [randomQuote, setRandomQuote] = useState('');
  const [showConfetti, setShowConfetti] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [affirmation, setAffirmation] = useState('');
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * QUOTES.length);
    setRandomQuote(QUOTES[randomIndex].text);
  }, []);

  const handleYesClick = () => {
    setStage(AppStage.ENVELOPE);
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
        contents: `Berikan satu kalimat afirmasi diri yang sangat hangat, puitis namun manusiawi dalam Bahasa Indonesia untuk seseorang yang sedang merasa ${mood}. Temanya adalah Valentine untuk diri sendiri. Jangan gunakan kata-kata klise, buatlah terasa seperti teman dekat yang bicara. Maksimal 15 kata agar ringkas.`,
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
    setStage(AppStage.QUESTION);
    setShowConfetti(false);
    setAffirmation('');
    setSelectedMood(null);
    const randomIndex = Math.floor(Math.random() * QUOTES.length);
    setRandomQuote(QUOTES[randomIndex].text);
  };

  const copyToClipboard = () => {
    const text = affirmation || randomQuote;
    navigator.clipboard.writeText(text);
    alert("Pesan tersalin! Bagikan kebahagiaan ini. ✨");
  };

  return (
    <div className="h-[100dvh] w-full flex flex-col items-center justify-center p-4 bg-[#fffafa] relative overflow-hidden transition-colors duration-1000 select-none">
      
      {/* Decorative Background */}
      <div className="absolute top-10 left-10 w-24 h-24 bg-rose-100 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-float"></div>
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-orange-100 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-float" style={{ animationDelay: '1s' }}></div>

      <main className="max-w-md w-full h-full flex flex-col items-center justify-center z-10 py-4">
        
        {stage === AppStage.QUESTION && (
          <div className="animate-in fade-in zoom-in duration-700 flex flex-col items-center text-center">
            <div className="mb-6 flex justify-center text-5xl animate-float">💝</div>
            <h1 className="text-3xl font-serif font-bold text-rose-800 mb-4 leading-tight px-4">
              Jadi Valentine-mu sendiri, <span className="italic underline decoration-rose-200">mau?</span>
            </h1>
            <p className="text-rose-600/70 text-base mb-10 leading-relaxed font-light px-8">
              Bukan soal hadiah, tapi soal menyadari bahwa kamu adalah orang terpenting dalam hidupmu.
            </p>
            <div className="flex flex-col gap-3 justify-center items-center w-full">
              <button onClick={handleYesClick} className="w-56 px-8 py-3 bg-rose-500 hover:bg-rose-600 text-white rounded-full font-bold text-base shadow-xl shadow-rose-200 transition-all hover:scale-105 active:scale-95">
                Ya, Tentu! ✨
              </button>
              <AvoidButton label="Mungkin nanti..." />
            </div>
          </div>
        )}

        {stage === AppStage.ENVELOPE && (
          <div className="animate-in fade-in slide-in-from-bottom-10 duration-700 flex flex-col items-center justify-center w-full">
            <h2 className="text-xl font-serif text-rose-800 mb-12 italic">Sebuah pesan menantimu...</h2>
            <Envelope isOpen={false} onOpen={handleEnvelopeOpen} message={randomQuote} />
          </div>
        )}

        {stage === AppStage.REVEAL && (
          <div className="animate-in fade-in zoom-in duration-700 flex flex-col items-center justify-center w-full h-full">
            <Envelope isOpen={true} onOpen={() => {}} message={randomQuote} />
            
            <div className="mt-8 space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500 fill-mode-both w-full max-w-[280px]">
              <div className="text-center">
                <h3 className="text-base font-semibold text-rose-800">Apa kabarmu hari ini?</h3>
                <p className="text-[11px] text-rose-400">Pilih mood untuk pesan afirmasi:</p>
              </div>
              
              <div className="grid grid-cols-2 gap-2 w-full">
                {(['Lelah', 'Senang', 'Insecure', 'Semangat'] as Mood[]).map((mood) => (
                  <button
                    key={mood}
                    onClick={() => generateAffirmation(mood)}
                    className="px-2 py-2.5 rounded-xl border border-rose-50 bg-white/60 text-rose-600 text-[13px] font-medium hover:bg-rose-50 hover:border-rose-200 transition-all active:scale-95 shadow-sm backdrop-blur-sm"
                  >
                    {mood === 'Lelah' && '😴 '}
                    {mood === 'Senang' && '😊 '}
                    {mood === 'Insecure' && '🥺 '}
                    {mood === 'Semangat' && '🔥 '}
                    {mood}
                  </button>
                ))}
              </div>

              <div className="pt-2 flex justify-center">
                <button onClick={handleReset} className="text-[10px] text-rose-300 uppercase tracking-[0.2em] hover:text-rose-500 transition-colors">
                  Ulangi Dari Awal
                </button>
              </div>
            </div>
          </div>
        )}

        {stage === AppStage.AFFIRMATION && (
          <div className="animate-in fade-in zoom-in duration-700 w-full px-2">
             <div className="bg-white/80 backdrop-blur-md border border-rose-50 p-6 rounded-[2rem] shadow-2xl relative max-w-sm mx-auto">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-rose-500 text-white text-[9px] px-3 py-1 rounded-full font-bold uppercase tracking-widest whitespace-nowrap">
                  Mood: {selectedMood}
                </div>
                
                {aiLoading ? (
                  <div className="py-6 flex flex-col items-center gap-3">
                    <div className="w-6 h-6 border-2 border-rose-100 border-t-rose-500 rounded-full animate-spin"></div>
                    <p className="text-rose-400 italic text-xs">Menulis untukmu...</p>
                  </div>
                ) : (
                  <div className="space-y-4 text-center">
                    <p className="text-lg md:text-xl font-serif text-rose-900 leading-relaxed italic">
                      "{affirmation}"
                    </p>
                    <div className="flex flex-col gap-2 pt-2">
                      <button onClick={copyToClipboard} className="w-full py-2.5 bg-rose-50 text-rose-600 rounded-xl font-bold text-xs hover:bg-rose-100 transition-colors">
                        Simpan Pesan 📋
                      </button>
                      <button onClick={() => setStage(AppStage.REVEAL)} className="w-full py-1 text-rose-400 text-[11px] hover:underline">
                        Ganti Mood
                      </button>
                    </div>
                  </div>
                )}
             </div>
             <div className="mt-8 flex justify-center">
              <button onClick={handleReset} className="text-rose-300 text-[10px] uppercase tracking-[0.2em] hover:text-rose-500 transition-colors">
                Kembali Ke Menu Utama
              </button>
             </div>
          </div>
        )}

      </main>

      {/* Confetti decoration */}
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
                opacity: 0.2
              }}
            >
              {['🌸', '✨', '💖', '⭐'][Math.floor(Math.random() * 4)]}
            </div>
          ))}
        </div>
      )}

      <footer className="absolute bottom-4 left-0 right-0 text-center opacity-30 pointer-events-none">
        <p className="text-rose-400 text-[8px] tracking-[0.4em] uppercase font-bold">
          SELF LOVE IS THE BEST LOVE • FEB 2026
        </p>
      </footer>
    </div>
  );
};

export default App;
