"use client";

import { useState } from 'react';
import { Search, TrendingUp, AlertTriangle, Lightbulb } from 'lucide-react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';

interface MarketData {
    quote: {
        symbol: string;
        price: string;
        high: string;
        low: string;
        percent_change: string;
    },
    analysis: string
}

export default function MarketAnalysis() {
    const [ticker, setTicker] = useState('');
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState<MarketData | null>(null);
    const [error, setError] = useState<string | null>(null);

    // Mock chart data for visualization since /time_series isn't wired to the frontend yet
    // In a full implementation, you'd fetch this from the backend
    const chartData = [
        { name: 'Jan', price: 120 },
        { name: 'Feb', price: 132 },
        { name: 'Mar', price: 101 },
        { name: 'Apr', price: 143 },
        { name: 'May', price: 150 },
        { name: 'Jun', price: 148 },
        { name: 'Jul', price: Number(data?.quote?.price) || 155 },
    ];

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!ticker) return;

        setLoading(true);
        setError(null);

        try {
            const res = await fetch('http://localhost:8000/api/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ticker: ticker.toUpperCase() })
            });

            const result = await res.json();

            if (result.status === 'success') {
                setData(result.data);
            } else {
                setError(result.message || 'Error fetching analysis');
            }
        } catch (err) {
            setError('Could not connect to the analysis server.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col gap-6">
            <form onSubmit={handleSearch} className="flex gap-2">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" size={20} />
                    <input
                        type="text"
                        value={ticker}
                        onChange={(e) => setTicker(e.target.value)}
                        placeholder="Search symbol (e.g. AAPL, NVDA)"
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-surface-100 dark:bg-surface-800 border-none outline-none focus:ring-2 focus:ring-primary-500 transition-all font-medium uppercase"
                    />
                </div>
                <button
                    type="submit"
                    disabled={loading || !ticker}
                    className="bg-primary-600 hover:bg-primary-700 text-white px-6 rounded-xl font-bold transition-colors disabled:opacity-50"
                >
                    {loading ? 'Analyzing...' : 'Analyze'}
                </button>
            </form>

            {error && (
                <div className="p-4 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-xl flex items-center gap-2">
                    <AlertTriangle size={20} /> {error}
                </div>
            )}

            {data && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    {/* Metric Cards */}
                    <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="p-4 rounded-xl bg-surface-50 dark:bg-surface-800 border border-surface-200 dark:border-surface-700">
                            <p className="text-surface-500 dark:text-surface-400 text-sm font-semibold">Current Price</p>
                            <p className="text-3xl font-bold">${data.quote.price}</p>
                            <p className={`text-sm font-medium mt-1 ${parseFloat(data.quote.percent_change) >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                {parseFloat(data.quote.percent_change) > 0 ? '+' : ''}{data.quote.percent_change}% Today
                            </p>
                        </div>
                        <div className="p-4 rounded-xl bg-surface-50 dark:bg-surface-800 border border-surface-200 dark:border-surface-700">
                            <p className="text-surface-500 dark:text-surface-400 text-sm font-semibold">Daily High</p>
                            <p className="text-2xl font-bold">${data.quote.high}</p>
                        </div>
                        <div className="p-4 rounded-xl bg-surface-50 dark:bg-surface-800 border border-surface-200 dark:border-surface-700">
                            <p className="text-surface-500 dark:text-surface-400 text-sm font-semibold">Daily Low</p>
                            <p className="text-2xl font-bold">${data.quote.low}</p>
                        </div>
                    </div>

                    {/* Chart */}
                    <div className="md:col-span-2 h-64 bg-surface-50 dark:bg-surface-800 rounded-xl p-4 border border-surface-200 dark:border-surface-700">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.1} />
                                <XAxis dataKey="name" stroke="currentColor" opacity={0.5} fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="currentColor" opacity={0.5} fontSize={12} tickLine={false} axisLine={false} domain={['dataMin - 10', 'dataMax + 10']} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'var(--color-surface-900)', border: 'none', borderRadius: '8px', color: 'white' }}
                                    itemStyle={{ color: 'var(--color-primary-400)' }}
                                />
                                <Line type="monotone" dataKey="price" stroke="var(--color-primary-500)" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    {/* AI Assessment */}
                    <div className="md:col-span-1 flex flex-col gap-4">
                        <div className="flex-1 bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 rounded-xl p-5 overflow-auto">
                            <h3 className="flex items-center gap-2 font-bold mb-3 text-primary-700 dark:text-primary-300">
                                <TrendingUp size={20} /> Ollama Assessment
                            </h3>
                            <div className="text-sm leading-relaxed whitespace-pre-wrap dark:text-surface-300">
                                {data.analysis}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {!data && !loading && !error && (
                <div className="flex flex-col items-center justify-center h-64 text-surface-400 dark:text-surface-500 text-center gap-4">
                    <Lightbulb size={48} opacity={0.5} />
                    <p>Enter a stock ticker to get started with AI analysis.</p>
                </div>
            )}
        </div>
    );
}
