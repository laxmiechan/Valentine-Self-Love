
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
        contents: `Berikan satu kalimat afirmasi diri yang sangat hangat, puitis namun manusiawi dalam Bahasa Indonesia untuk seseorang yang sedang merasa ${mood}. Temanya adalah Valentine untuk diri sendiri. Jangan gunakan kata-kata klise, buatlah terasa seperti teman dekat yang bicara. Maksimal 20 kata.`,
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
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#fffafa] relative overflow-hidden transition-colors duration-1000">
      
      {/* Decorative Background */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-rose-100 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-float"></div>
      <div className="absolute bottom-10 right-10 w-48 h-48 bg-orange-100 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-float" style={{ animationDelay: '1s' }}></div>

      <main className="max-w-md w-full text-center z-10 flex flex-col items-center">
        
        {stage === AppStage.QUESTION && (
          <div className="animate-in fade-in zoom-in duration-700">
            <div className="mb-8 flex justify-center text-6xl animate-float">💝</div>
            <h1 className="text-4xl font-serif font-bold text-rose-800 mb-6 leading-tight px-4">
              Jadi Valentine-mu sendiri, <span className="italic underline decoration-rose-200">mau?</span>
            </h1>
            <p className="text-rose-600/70 text-lg mb-12 leading-relaxed font-light px-6">
              Bukan soal cokelat, tapi soal mengakui bahwa kamu layak dicintai oleh dirimu sendiri.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button onClick={handleYesClick} className="w-64 sm:w-auto px-10 py-4 bg-rose-500 hover:bg-rose-600 text-white rounded-full font-bold text-lg shadow-xl shadow-rose-200 transition-all hover:scale-105 active:scale-95">
                Ya, Tentu! ✨
              </button>
              <AvoidButton label="Mungkin nanti..." />
            </div>
          </div>
        )}

        {stage === AppStage.ENVELOPE && (
          <div className="animate-in fade-in slide-in-from-bottom-10 duration-700 flex flex-col items-center w-full">
            <h2 className="text-2xl font-serif text-rose-800 mb-16 italic">Sebuah pesan menantimu...</h2>
            <Envelope isOpen={false} onOpen={handleEnvelopeOpen} message={randomQuote} />
          </div>
        )}

        {stage === AppStage.REVEAL && (
          <div className="animate-in fade-in zoom-in duration-700 flex flex-col items-center w-full">
            <Envelope isOpen={true} onOpen={() => {}} message={randomQuote} />
            
            <div className="mt-20 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500 fill-mode-both">
              <div className="space-y-2">
                <h3 className="text-lg font-medium text-rose-800">Bagaimana perasaanmu saat ini?</h3>
                <p className="text-sm text-rose-400">Pilih mood-mu untuk pesan khusus:</p>
              </div>
              
              <div className="grid grid-cols-2 gap-3 px-4">
                {(['Lelah', 'Senang', 'Insecure', 'Semangat'] as Mood[]).map((mood) => (
                  <button
                    key={mood}
                    onClick={() => generateAffirmation(mood)}
                    className="px-4 py-3 rounded-2xl border border-rose-100 bg-white text-rose-600 text-sm font-medium hover:bg-rose-50 hover:border-rose-300 transition-all active:scale-95 shadow-sm"
                  >
                    {mood === 'Lelah' && '😴 '}
                    {mood === 'Senang' && '😊 '}
                    {mood === 'Insecure' && '🥺 '}
                    {mood === 'Semangat' && '🔥 '}
                    {mood}
                  </button>
                ))}
              </div>

              <button onClick={handleReset} className="text-xs text-rose-300 uppercase tracking-widest hover:text-rose-500 transition-colors">
                Kembali ke awal
              </button>
            </div>
          </div>
        )}

        {stage === AppStage.AFFIRMATION && (
          <div className="animate-in fade-in zoom-in duration-700 w-full px-4">
             <div className="bg-white/80 backdrop-blur-md border border-rose-100 p-8 rounded-[2rem] shadow-2xl relative">
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-rose-500 text-white text-xs px-4 py-1 rounded-full font-bold uppercase tracking-tighter">
                  Untuk Kamu yang {selectedMood}
                </div>
                
                {aiLoading ? (
                  <div className="py-8 flex flex-col items-center gap-4">
                    <div className="w-8 h-8 border-4 border-rose-200 border-t-rose-500 rounded-full animate-spin"></div>
                    <p className="text-rose-400 italic text-sm">Sedang merangkai kata hangat...</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <p className="text-xl md:text-2xl font-serif text-rose-900 leading-relaxed italic">
                      "{affirmation}"
                    </p>
                    <div className="flex flex-col gap-3 pt-4">
                      <button onClick={copyToClipboard} className="w-full py-3 bg-rose-50 text-rose-600 rounded-xl font-semibold text-sm hover:bg-rose-100 transition-colors">
                        Salin Pesan 📋
                      </button>
                      <button onClick={() => setStage(AppStage.REVEAL)} className="w-full py-3 text-rose-400 text-sm hover:underline">
                        Pilih mood lain
                      </button>
                    </div>
                  </div>
                )}
             </div>
             <button onClick={handleReset} className="mt-12 text-rose-300 text-xs uppercase tracking-widest hover:text-rose-500 transition-colors">
               Mulai dari awal
             </button>
          </div>
        )}

      </main>

      {/* Confetti */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute text-2xl animate-bounce"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
                opacity: 0.3
              }}
            >
              {['🌸', '✨', '💖', '⭐'][Math.floor(Math.random() * 4)]}
            </div>
          ))}
        </div>
      )}

      <footer className="absolute bottom-6 left-0 right-0 text-center opacity-40">
        <p className="text-rose-400 text-[9px] tracking-[0.3em] uppercase">
          Love Yourself First • 2025
        </p>
      </footer>
    </div>
  );
};

export default App;
