import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: "赤字や債務超過の状態でも売却できますか？",
    answer: "はい、可能です。赤字であっても「長年の顧客基盤」「独自の技術」「好立地の不動産」などに価値がつくケースは多々あります。まずは諦めずにご相談ください。"
  },
  {
    question: "従業員や取引先に知られずに進められますか？",
    answer: "もちろんです。M&Aにおいて秘密保持は最も重要です。初期段階では社名は伏せて買い手を探しますし、最終契約の直前まで従業員様へ開示しないことが一般的です。"
  },
  {
    question: "相談料や着手金はかかりますか？",
    answer: "いいえ、一切かかりません。弊社は「完全成功報酬制」を採用しており、売却が成立して初めて報酬をいただいております。万が一成約しなかった場合、費用は1円もいただきません。"
  },
  {
    question: "会社を売却した後、私はどうなりますか？",
    answer: "通常は一定期間（数ヶ月〜1年程度）顧問や相談役として引き継ぎをお願いすることが多いですが、その後は完全に引退され、退職金（株式譲渡益）でセカンドライフを楽しまれる方が大半です。"
  },
  {
    question: "個人保証（連帯保証）はどうなりますか？",
    answer: "基本的には買い手企業が借入金とともに連帯保証も引き継ぐ形になります。オーナー様は個人保証から外れることができるため、精神的な重圧からも解放されます。"
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl flex items-center justify-center gap-3">
            <HelpCircle className="text-orange-600 w-8 h-8" />
            よくあるご質問
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            オーナー様からよくいただくご質問をまとめました。
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
            >
              <button
                className="w-full px-6 py-5 text-left bg-white hover:bg-gray-50 focus:outline-none flex justify-between items-center"
                onClick={() => toggleFAQ(index)}
              >
                <span className="text-lg font-bold text-gray-800 flex items-start gap-3">
                  <span className="text-orange-600 flex-shrink-0">Q.</span>
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <ChevronUp className="text-gray-400 w-5 h-5 flex-shrink-0" />
                ) : (
                  <ChevronDown className="text-gray-400 w-5 h-5 flex-shrink-0" />
                )}
              </button>
              
              {openIndex === index && (
                <div className="px-6 py-5 bg-orange-50/50 border-t border-gray-100">
                  <div className="flex items-start gap-3">
                    <span className="text-orange-600 font-bold flex-shrink-0">A.</span>
                    <p className="text-gray-700 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;