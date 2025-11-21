import React, { useState } from 'react';
import { Sparkles, Send, Loader2 } from 'lucide-react';
import { assessBusinessPotential } from '../services/geminiService';

const AIAssessment: React.FC = () => {
  const [formData, setFormData] = useState({
    industry: '',
    years: '',
    revenue: '',
    concern: ''
  });
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    
    const assessment = await assessBusinessPotential(formData);
    setResult(assessment);
    setLoading(false);
  };

  return (
    <section id="assessment" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-orange-500 opacity-10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 opacity-10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center p-3 bg-indigo-800/50 rounded-full mb-4 border border-indigo-500/30 backdrop-blur-sm">
            <Sparkles className="text-yellow-400 w-6 h-6 mr-2" />
            <span className="font-bold text-indigo-100">AI事業承継アドバイザー</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">あなたの会社の「秘めた価値」を簡易診断</h2>
          <p className="text-slate-300 text-lg">
            「うちのような会社でも売れるのか？」<br/>
            簡単な情報を入力するだけで、AIが可能性とアドバイスをお伝えします。<br/>
            <span className="text-sm text-slate-400">※個人情報は入力不要です。お気軽にお試しください。</span>
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-10 border border-white/10 shadow-2xl">
          {!result ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">業種</label>
                  <select
                    name="industry"
                    required
                    className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition"
                    onChange={handleChange}
                  >
                    <option value="">選択してください</option>
                    <option value="製造業">製造業</option>
                    <option value="建設業">建設業</option>
                    <option value="小売・卸売">小売・卸売</option>
                    <option value="飲食・サービス">飲食・サービス</option>
                    <option value="IT・通信">IT・通信</option>
                    <option value="医療・福祉">医療・福祉</option>
                    <option value="その他">その他</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">創業年数（約）</label>
                  <div className="relative">
                    <input
                      type="number"
                      name="years"
                      required
                      placeholder="例: 30"
                      className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition"
                      onChange={handleChange}
                    />
                    <span className="absolute right-4 top-3 text-slate-400">年</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">直近の年商（概算）</label>
                  <div className="relative">
                    <input
                      type="text"
                      name="revenue"
                      required
                      placeholder="例: 5000万円"
                      className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition"
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">現在の一番の悩み</label>
                  <input
                    type="text"
                    name="concern"
                    required
                    placeholder="例: 後継者がいない、赤字が続いている"
                    className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition"
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg transform transition hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin mr-2" />
                      AIが分析中...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2" />
                      AIアドバイスを受け取る
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : (
            <div className="animate-fadeIn">
              <div className="bg-slate-800/80 rounded-xl p-6 md:p-8 border border-orange-500/30">
                <div className="flex items-center mb-4">
                  <div className="p-2 bg-orange-500 rounded-lg mr-3">
                    <Sparkles className="text-white w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-orange-100">AIからのアドバイス</h3>
                </div>
                <div className="prose prose-invert max-w-none mb-6 text-lg leading-relaxed whitespace-pre-line text-slate-200">
                  {result}
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8 border-t border-slate-700 pt-6">
                  <button
                    onClick={() => setResult(null)}
                    className="px-6 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition"
                  >
                    もう一度診断する
                  </button>
                  <a
                    href="#contact"
                    className="px-8 py-3 rounded-lg bg-white text-slate-900 font-bold hover:bg-slate-200 transition shadow-lg flex items-center justify-center"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    詳細な無料査定を申し込む
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AIAssessment;