import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
                <span className="text-2xl font-bold tracking-wider">継承<span className="text-orange-500">パートナーズ</span></span>
                <p className="mt-4 text-slate-400 text-sm">
                    中小企業の「価値」を見出し、<br/>
                    次世代へつなぐ架け橋となります。
                </p>
            </div>
            <div>
                <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">サービス</h3>
                <ul className="mt-4 space-y-4">
                    <li><a href="#" className="text-base text-gray-300 hover:text-white">会社概要</a></li>
                    <li><a href="#" className="text-base text-gray-300 hover:text-white">プライバシーポリシー</a></li>
                    <li><a href="#" className="text-base text-gray-300 hover:text-white">特商法に基づく表記</a></li>
                </ul>
            </div>
             <div>
                <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">お問い合わせ</h3>
                <p className="mt-4 text-base text-gray-300">
                    〒100-0000<br/>
                    東京都千代田区大手町1-1-1<br/>
                    XXビル 10F
                </p>
            </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-8 md:flex md:items-center md:justify-between">
          <p className="text-base text-gray-400 text-center w-full">
            &copy; 2024 Keisho Partners. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;