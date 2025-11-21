import React from 'react';
import { Phone, Search, FileText, Handshake, ArrowRight } from 'lucide-react';

const steps = [
  {
    icon: <Phone className="w-8 h-8 text-orange-600" />,
    title: "1. お問い合わせ・無料相談",
    desc: "まずはお電話かフォームよりご連絡ください。秘密厳守で対応いたします。"
  },
  {
    icon: <Search className="w-8 h-8 text-orange-600" />,
    title: "2. 面談・簡易査定",
    desc: "決算書などを拝見し、概算の買取価格をご提示します。最短3日で提示可能です。"
  },
  {
    icon: <FileText className="w-8 h-8 text-orange-600" />,
    title: "3. 基本合意・詳細調査",
    desc: "条件が合えば基本合意書を締結し、より詳細な確認（デューデリジェンス）を行います。"
  },
  {
    icon: <Handshake className="w-8 h-8 text-orange-600" />,
    title: "4. ご契約・代金決済",
    desc: "最終契約を結び、譲渡代金をお支払いします。従業員様への説明もサポートします。"
  }
];

const Process: React.FC = () => {
  return (
    <section id="process" className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            現金化までの流れ
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            複雑な手続きは私たちがサポートします。<br/>
            オーナー様は最小限の負担で進めることができます。
          </p>
        </div>

        <div className="relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-300 -translate-y-1/2 z-0 transform scale-x-90"></div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-md flex flex-col items-center text-center hover:shadow-xl transition-shadow duration-300 border border-gray-100">
                <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mb-4 border-2 border-orange-100">
                    {step.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
                
                {/* Mobile arrow */}
                {index < steps.length - 1 && (
                    <div className="md:hidden mt-4 text-gray-300">
                        <ArrowRight className="w-6 h-6 mx-auto transform rotate-90" />
                    </div>
                )}
                </div>
            ))}
            </div>
        </div>

        <div className="mt-12 bg-white p-6 rounded-lg border-l-4 border-orange-500 shadow-sm max-w-3xl mx-auto">
            <h4 className="font-bold text-lg text-gray-800 mb-2">スピード対応が可能です</h4>
            <p className="text-gray-600">
                小規模な案件であれば、最短1ヶ月程度でクロージング（代金決済）まで完了した事例もございます。
                「今月中に資金が必要」といったご事情もお気軽にご相談ください。
            </p>
        </div>
      </div>
    </section>
  );
};

export default Process;