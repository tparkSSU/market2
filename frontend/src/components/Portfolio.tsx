"use client";

import { useState } from 'react';
import { Briefcase, AlertCircle, TrendingUp, Cpu } from 'lucide-react';

export default function Portfolio() {
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(false);
    const [feedback, setFeedback] = useState<string | null>(null);

    const handleAnalyze = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!description.trim()) return;

        setLoading(true);
        setFeedback(null);

        try {
            const res = await fetch('http://localhost:8000/api/portfolio_check', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ description })
            });

            const result = await res.json();

            if (result.status === 'success') {
                setFeedback(result.feedback);
            } else {
                setFeedback('Error analyzing portfolio: ' + (result.message || 'Unknown error'));
            }
        } catch (err) {
            setFeedback('Could not connect to the analysis server.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col gap-6">
            <form onSubmit={handleAnalyze} className="flex flex-col gap-4">
                <label htmlFor="portfolio-desc" className="text-sm font-semibold text-surface-600 dark:text-surface-300">
                    Describe your current portfolio or investment strategy
                </label>
                <textarea
                    id="portfolio-desc"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="e.g. I have 60% in AAPL, 20% in TSLA, and 20% in various crypto. I want high risk/high reward."
                    rows={4}
                    className="w-full p-4 rounded-xl bg-surface-100 dark:bg-surface-800 border-none outline-none focus:ring-2 focus:ring-primary-500 transition-all text-sm resize-none"
                />
                <button
                    type="submit"
                    disabled={loading || !description.trim()}
                    className="bg-primary-600 hover:bg-primary-700 text-white py-3 rounded-xl font-bold transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                    {loading ? <Cpu className="animate-spin" size={18} /> : <Briefcase size={18} />}
                    {loading ? 'Analyzing...' : 'Get AI Feedback'}
                </button>
            </form>

            {feedback && (
                <div className="bg-surface-50 dark:bg-surface-800 border border-surface-200 dark:border-surface-700 rounded-xl p-5 animate-in fade-in slide-in-from-bottom-2">
                    <div className="flex items-center gap-2 mb-4 text-primary-600 dark:text-primary-400 font-bold">
                        <TrendingUp size={20} /> Analysis Results
                    </div>
                    <div className="text-sm leading-relaxed whitespace-pre-wrap dark:text-surface-300">
                        {feedback}
                    </div>
                </div>
            )}

            {!feedback && !loading && (
                <div className="bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 p-4 rounded-xl text-sm flex gap-3">
                    <AlertCircle className="flex-shrink-0" size={20} />
                    <p>This tool provides AI-generated analysis for educational purposes only and should not be considered financial advice.</p>
                </div>
            )}
        </div>
    );
}
