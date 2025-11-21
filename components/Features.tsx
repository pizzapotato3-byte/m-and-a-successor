import React from 'react';
import { ShieldCheck, HeartHandshake, Wallet, Clock } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      name: '完全成功報酬制',
      description: '着手金や中間金は一切いただきません。売却が成立した時のみ費用が発生するので、リスクゼロで始められます。',
      icon: Wallet,
    },
    {
      name: '小規模・赤字でもOK',
      description: '「うちは赤字だから」「小さいから」と諦めないでください。技術や顧客基盤、立地などに価値を見出します。',
      icon: ShieldCheck,
    },
    {
      name: '従業員の雇用維持',
      description: '最も心配なのは残される従業員のことでしょう。私たちは雇用維持を最優先条件として買い手を探します。',
      icon: HeartHandshake,
    },
    {
      name: 'オーナー様の負担軽減',
      description: '面倒な資料作成や交渉はプロが代行。ご高齢のオーナー様でも無理なく進められるようサポートします。',
      icon: Clock,
    },
  ];

  return (
    <div id="features" className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base text-orange-600 font-semibold tracking-wide uppercase">選ばれる理由</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            私たちは「小さな会社の承継」のプロです
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
            大手M&A仲介会社が扱わないような小規模な案件も、私たちは大切に取り扱います。
          </p>
        </div>

        <div className="mt-10">
          <dl className="space-y-10 md:space-y-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-10">
            {features.map((feature) => (
              <div key={feature.name} className="relative">
                <dt>
                  <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-orange-500 text-white">
                    <feature.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="ml-16 text-lg leading-6 font-medium text-gray-900">{feature.name}</p>
                </dt>
                <dd className="mt-2 ml-16 text-base text-gray-500">{feature.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
};

export default Features;