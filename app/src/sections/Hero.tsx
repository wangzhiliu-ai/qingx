import { useEffect, useState } from 'react';
import { ChevronDown, Shield, FileText, Award } from 'lucide-react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToContent = () => {
    document.getElementById('contents')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* 背景装饰 */}
      <div className="absolute inset-0 grid-bg opacity-50" />
      
      {/* 装饰圆环 */}
      <div className="absolute top-20 right-20 w-64 h-64 border border-slate-200 rounded-full opacity-40" />
      <div className="absolute bottom-32 left-16 w-48 h-48 border border-slate-200 rounded-full opacity-30" />
      <div className="absolute top-1/3 left-1/4 w-3 h-3 bg-amber-400/30 rounded-full" />
      
      {/* 角落装饰 */}
      <div className="absolute top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-slate-200" />
      <div className="absolute bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-slate-200" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-20 text-center">
        {/* 档案标签 */}
        <div 
          className={`inline-flex items-center gap-2 tag mb-10 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>官方档案文件</span>
        </div>

        {/* 主标题 */}
        <h1 
          className={`font-serif text-5xl md:text-6xl font-bold text-slate-800 mb-6 tracking-tight transition-all duration-700 delay-100 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          零风险合作
        </h1>
        
        <h2 
          className={`font-serif text-3xl md:text-4xl text-slate-600 mb-8 transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          全方位保障体系
        </h2>

        {/* 副标题 */}
        <p 
          className={`text-xl text-slate-500 mb-4 transition-all duration-700 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          倾心有约酒店合作风险保障体系说明
        </p>

        <p 
          className={`text-lg text-slate-400 mb-14 transition-all duration-700 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          彻底打破您的顾虑 · 实现零成本增收
        </p>

        {/* 核心亮点 */}
        <div 
          className={`flex flex-wrap justify-center gap-6 mb-16 transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="flex items-center gap-3 bg-white px-6 py-4 rounded-lg border border-slate-200 shadow-sm">
            <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center">
              <Shield className="w-5 h-5 text-amber-400" />
            </div>
            <span className="text-slate-700 font-medium">零风险保障</span>
          </div>
          <div className="flex items-center gap-3 bg-white px-6 py-4 rounded-lg border border-slate-200 shadow-sm">
            <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center">
              <Award className="w-5 h-5 text-amber-400" />
            </div>
            <span className="text-slate-700 font-medium">合法合规</span>
          </div>
          <div className="flex items-center gap-3 bg-white px-6 py-4 rounded-lg border border-slate-200 shadow-sm">
            <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center">
              <FileText className="w-5 h-5 text-amber-400" />
            </div>
            <span className="text-slate-700 font-medium">资质齐全</span>
          </div>
        </div>

        {/* 滚动提示 */}
        <button
          onClick={scrollToContent}
          className={`inline-flex flex-col items-center gap-2 text-slate-400 hover:text-slate-600 transition-all duration-500 delay-600 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <span className="text-sm tracking-wider">浏览档案</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </button>
      </div>

      {/* 底部渐变 */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#faf9f6] to-transparent" />
    </section>
  );
}
