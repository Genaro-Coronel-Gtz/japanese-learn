import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import '../App.css';

const HIRAGANA_DATA = [
    { symbol: 'あ', romaji: 'a' }, { symbol: 'い', romaji: 'i' },
    { symbol: 'う', romaji: 'u' }, { symbol: 'え', romaji: 'e' },
    { symbol: 'お', romaji: 'o' }, { symbol: 'か', romaji: 'ka' },
    { symbol: 'き', romaji: 'ki' }, { symbol: 'く', romaji: 'ku' },
    { symbol: 'け', romaji: 'ke' }, { symbol: 'こ', romaji: 'ko' },
    { symbol: 'さ', romaji: 'sa' }, { symbol: 'し', romaji: 'shi' },
    { symbol: 'す', romaji: 'su' }, { symbol: 'せ', romaji: 'se' },
    { symbol: 'そ', romaji: 'so' }
];

const Hiragana: React.FC = () => {
    const [gameState, setGameState] = useState<'menu' | 'playing'>('menu');
    const [config, setConfig] = useState({ pairs: 10 });
    const [cards, setCards] = useState<any[]>([]);
    const [flipped, setFlipped] = useState<string[]>([]);
    const [solved, setSolved] = useState<string[]>([]);
    const [jpVoice, setJpVoice] = useState<SpeechSynthesisVoice | null>(null);

    const loadVoices = useCallback(() => {
        const voices = window.speechSynthesis.getVoices();
        const japaneseVoices = voices.filter(v => v.lang.startsWith('ja'));
        setJpVoice(japaneseVoices[4] || japaneseVoices[0] || null);
    }, []);

    useEffect(() => {
        loadVoices();
        if (window.speechSynthesis.onvoiceschanged !== undefined) {
            window.speechSynthesis.onvoiceschanged = loadVoices;
        }
    }, [loadVoices]);

    const speak = (text: string) => {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        if (jpVoice) utterance.voice = jpVoice;
        utterance.lang = 'ja-JP';
        utterance.rate = 0.8;
        window.speechSynthesis.speak(utterance);
    };

    const startGame = () => {
        const selection = [...HIRAGANA_DATA].sort(() => 0.5 - Math.random()).slice(0, config.pairs);
        const gameCards = selection.flatMap((item, idx) => [
            { id: `s-${idx}`, content: item.symbol, matchId: idx, voice: item.symbol, type: 'hira' },
            { id: `r-${idx}`, content: item.romaji, matchId: idx, voice: item.symbol, type: 'romaji' }
        ]).sort(() => 0.5 - Math.random());
        
        setCards(gameCards);
        setSolved([]);
        setFlipped([]);
        setGameState('playing');
    };

    if (gameState === 'menu') {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-slate-950 p-6 text-center">
                <h1 className="text-6xl md:text-8xl font-black text-teal-400 italic mb-2 tracking-tighter">HIRAGANA</h1>
                <p className="text-slate-500 font-bold text-[10px] uppercase tracking-[0.3em] mb-10">Entrenamiento de Sílabas</p>
                
                <div className="bg-slate-900 p-8 rounded-[40px] border border-slate-800 w-full max-w-sm space-y-6 shadow-2xl text-left">
                    <div>
                        <label className="text-[10px] font-black text-slate-500 uppercase ml-2 mb-2 block tracking-widest">Número de Pares</label>
                        <select 
                            className="w-full bg-slate-800 p-4 rounded-2xl border border-slate-700 text-white outline-none cursor-pointer" 
                            value={config.pairs} 
                            onChange={(e) => setConfig({ pairs: parseInt(e.target.value) })}
                        >
                            <option value={5}>5 Pares</option>
                            <option value={8}>8 Pares</option>
                            <option value={10}>10 Pares</option>
                            <option value={15}>15 Pares</option>
                        </select>
                    </div>

                    <button onClick={startGame} className="w-full bg-white text-slate-950 py-5 rounded-3xl font-black text-xl hover:bg-teal-400 transition-all active:scale-95 shadow-xl">
                        EMPEZAR JUEGO
                    </button>
                    
                    <Link to="/" className="block text-center text-slate-500 text-[10px] font-bold uppercase tracking-widest hover:text-white transition-all">
                        ← Volver al inicio
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0b0f1a] p-4 md:p-8">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-10">
                    <button onClick={() => setGameState('menu')} className="back-btn">MENÚ</button>
                    <div className="score-badge">
                        <span className="italic">{solved.length / 2} / {cards.length / 2}</span>
                    </div>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4">
                    {cards.map(card => (
                        <div key={card.id} className="card-container" onClick={() => {
                            if (flipped.length === 2 || solved.includes(card.id) || flipped.includes(card.id)) return;
                            
                            speak(card.voice);
                            
                            const newFlipped = [...flipped, card.id];
                            setFlipped(newFlipped);
                            
                            if (newFlipped.length === 2) {
                                const c1 = cards.find(c => c.id === newFlipped[0]);
                                const c2 = cards.find(c => c.id === newFlipped[1]);

                                if (c1.matchId === c2.matchId) {
                                    setTimeout(() => {
                                        setSolved(prev => [...prev, c1.id, c2.id]);
                                        setFlipped([]);
                                    }, 2000);
                                } else {
                                    setTimeout(() => setFlipped([]), 1000);
                                }
                            }
                        }}>
                            <div className={`flip-card-inner ${flipped.includes(card.id) || solved.includes(card.id) ? 'flipped' : ''}`}>
                                <div className="card-face card-back">
                                    {card.type === 'hira' && <div className="absolute top-3 right-3 w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.6)]"></div>}
                                    <div className="w-1.5 h-1.5 bg-slate-700 rounded-full"></div>
                                </div>
                                <div className={`card-face card-front ${solved.includes(card.id) ? 'is-solved' : ''}`}>
                                    <span className="text-3xl font-black">{card.content}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Hiragana;