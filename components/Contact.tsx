import React from 'react';
import { Phone } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="bg-gray-50 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-orange-600 py-8 px-6 sm:px-10 text-center">
            <h2 className="text-3xl font-extrabold text-white">無料相談・査定のお申し込み</h2>
            <p className="mt-2 text-orange-100 text-lg">
              まだ売却を決めていなくても構いません。<br/>
              まずは「選択肢を知る」ことから始めませんか？
            </p>
          </div>
          
          <div className="p-6 sm:p-10">
            <div className="flex flex-col md:flex-row gap-8 mb-10 items-center justify-center bg-orange-50 p-6 rounded-lg border border-orange-100">
                <div className="text-center md:text-left">
                    <p className="text-sm font-bold text-gray-500 uppercase tracking-wide">お電話でのご相談</p>
                    <div className="flex items-center justify-center md:justify-start gap-2 mt-1">
                        <Phone className="text-orange-600" size={24} />
                        <span className="text-3xl font-bold text-gray-800">0120-XXX-XXX</span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">平日 9:00〜18:00（土日祝休み）</p>
                </div>
                <div className="hidden md:block w-px h-16 bg-gray-300"></div>
                <div className="text-gray-600 text-sm">
                    <p>専門の担当者が親身になってお話を伺います。</p>
                    <p>「Webを見た」とお伝えいただけるとスムーズです。</p>
                </div>
            </div>

            <form className="space-y-6">
              <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="company-name" className="block text-sm font-medium text-gray-700">
                    会社名・屋号
                  </label>
                  <div className="mt-1">
                    <input
                      type="text"
                      name="company-name"
                      id="company-name"
                      className="py-3 px-4 block w-full shadow-sm focus:ring-orange-500 focus:border-orange-500 border-gray-300 rounded-md border"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                    ご担当者様お名前 <span className="text-red-500">*</span>
                  </label>
                  <div className="mt-1">
                    <input
                      type="text"
                      name="name"
                      id="name"
                      required
                      className="py-3 px-4 block w-full shadow-sm focus:ring-orange-500 focus:border-orange-500 border-gray-300 rounded-md border"
                    />
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    メールアドレス <span className="text-red-500">*</span>
                  </label>
                  <div className="mt-1">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="py-3 px-4 block w-full shadow-sm focus:ring-orange-500 focus:border-orange-500 border-gray-300 rounded-md border"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                    電話番号 <span className="text-red-500">*</span>
                  </label>
                  <div className="mt-1">
                    <input
                      type="text"
                      name="phone"
                      id="phone"
                      required
                      className="py-3 px-4 block w-full shadow-sm focus:ring-orange-500 focus:border-orange-500 border-gray-300 rounded-md border"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                  ご相談内容（任意）
                </label>
                <div className="mt-1">
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="py-3 px-4 block w-full shadow-sm focus:ring-orange-500 focus:border-orange-500 border border-gray-300 rounded-md"
                    placeholder="例：廃業を考えているが、売却できるか知りたい。"
                  ></textarea>
                </div>
              </div>

              <div className="text-center">
                <button
                  type="button" // Changed to button to prevent actual submission in demo
                  onClick={() => alert("お問い合わせありがとうございます。担当者よりご連絡いたします。")}
                  className="w-full inline-flex justify-center py-4 px-6 border border-transparent shadow-sm text-lg font-medium rounded-md text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors"
                >
                  無料相談を申し込む
                </button>
                <p className="mt-4 text-xs text-gray-500">
                  ご入力いただいた情報は、お問い合わせへの対応のみに利用し、第三者に提供することはございません。
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;