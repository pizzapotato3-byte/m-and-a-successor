import React from 'react';
import { XCircle, CheckCircle, Banknote, Users, Briefcase } from 'lucide-react';

const Comparison: React.FC = () => {
  return (
    <section id="comparison" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            「廃業」と「会社売却」の決定的な違い
          </h2>
          <p className="mt-4 text-xl text-gray-500 max-w-3xl mx-auto">
            会社をたたむには、想像以上のコストと手間がかかります。<br/>
            一方、会社を譲ることで得られるメリットは大きいです。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Liquidation Card */}
          <div className="bg-gray-50 rounded-2xl p-8 border-2 border-gray-200 shadow-sm relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-2 bg-gray-300"></div>
            <div className="flex items-center justify-center w-16 h-16 bg-gray-200 rounded-full mb-6 mx-auto">
              <XCircle className="text-gray-500 w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-center text-gray-700 mb-6">廃業・清算する場合</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 flex items-center justify-center rounded-full border-2 border-gray-300 text-gray-500 font-bold text-sm mr-3">×</span>
                <span className="text-gray-600 font-medium">店舗・工場の原状回復費用がかかる</span>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 flex items-center justify-center rounded-full border-2 border-gray-300 text-gray-500 font-bold text-sm mr-3">×</span>
                <span className="text-gray-600 font-medium">在庫や設備の処分で二束三文になる</span>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 flex items-center justify-center rounded-full border-2 border-gray-300 text-gray-500 font-bold text-sm mr-3">×</span>
                <span className="text-gray-600 font-medium">従業員を解雇しなければならない</span>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 flex items-center justify-center rounded-full border-2 border-gray-300 text-gray-500 font-bold text-sm mr-3">×</span>
                <span className="text-gray-600 font-medium">取引先に迷惑がかかる</span>
              </li>
            </ul>
             <div className="mt-8 bg-gray-200 rounded-lg p-4 text-center font-bold text-gray-600">
                手元に残るお金： ほぼゼロ または マイナス
             </div>
          </div>

          {/* Selling Card */}
          <div className="bg-orange-50 rounded-2xl p-8 border-2 border-orange-200 shadow-lg relative overflow-hidden transform md:-translate-y-4">
            <div className="absolute top-0 left-0 w-full h-2 bg-orange-500"></div>
            <div className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse">
              おすすめ
            </div>
            <div className="flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-6 mx-auto">
              <CheckCircle className="text-orange-600 w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-center text-orange-800 mb-6">当社に売却する場合</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 flex items-center justify-center rounded-full bg-orange-100 text-orange-600 font-bold text-sm mr-3">
                    <Banknote size={14} />
                </span>
                <span className="text-gray-800 font-medium">株式譲渡益（退職金代わり）が手に入る</span>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 flex items-center justify-center rounded-full bg-orange-100 text-orange-600 font-bold text-sm mr-3">
                    <Briefcase size={14} />
                </span>
                <span className="text-gray-800 font-medium">廃業コスト・処分費用がゼロに</span>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 flex items-center justify-center rounded-full bg-orange-100 text-orange-600 font-bold text-sm mr-3">
                    <Users size={14} />
                </span>
                <span className="text-gray-800 font-medium">従業員の雇用を守れる</span>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-6 w-6 flex items-center justify-center rounded-full bg-orange-100 text-orange-600 font-bold text-sm mr-3">◎</span>
                <span className="text-gray-800 font-medium">事業・屋号が未来へ残る</span>
              </li>
            </ul>
            <div className="mt-8 bg-orange-600 rounded-lg p-4 text-center font-bold text-white text-lg shadow-md">
                手元に残るお金： 数百万円 〜 数億円
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Comparison;