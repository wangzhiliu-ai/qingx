import { useEffect, useRef, useState } from 'react';
import { TrendingUp, Users, DollarSign, BarChart3 } from 'lucide-react';

const stats = [
  { value: '800亿', label: '2025年市场规模', unit: '元', icon: DollarSign },
  { value: '1500亿', label: '2030年预测规模', unit: '元', icon: TrendingUp },
  { value: '3000万+', label: '活跃用户', unit: '人', icon: Users },
  { value: '15%+', label: '年复合增长率', unit: '', icon: BarChart3 },
];

export default function Market() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="market" ref={sectionRef} className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* 标题 */}
        <div className="section-header mb-12">
          <div className="inline-flex items-center gap-2 tag mb-4">
            <TrendingUp className="w-4 h-4" />
            <span>MARKET OPPORTUNITY</span>
          </div>
          <h2 className="font-serif text-4xl font-bold text-slate-800 mb-3">
            上门按摩行业：千亿级蓝海市场
          </h2>
          <p className="text-xl text-slate-500">
            市场规模持续高速增长，酒店合作成重要渠道
          </p>
        </div>

        {/* 数据卡片 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className={`archive-card p-6 text-center transition-all duration-600 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-slate-600" />
                </div>
                <div className="stat-highlight text-3xl md:text-4xl mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-500">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* 详细说明 - 混排布局 */}
        <div 
          className={`grid md:grid-cols-2 gap-8 transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="archive-card p-8">
            <h3 className="font-serif text-xl font-semibold text-slate-800 mb-6">
              市场规模持续高速增长
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <span className="w-8 h-8 bg-slate-800 text-amber-400 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">1</span>
                <div>
                  <span className="text-slate-700">2025年市场规模达</span>
                  <span className="stat-highlight text-xl ml-2">800亿元</span>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="w-8 h-8 bg-slate-800 text-amber-400 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">2</span>
                <div>
                  <span className="text-slate-700">年复合增长率 </span>
                  <span className="stat-highlight text-xl ml-2">15%+</span>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="w-8 h-8 bg-slate-800 text-amber-400 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">3</span>
                <div>
                  <span className="text-slate-700">2030年预测规模将突破</span>
                  <span className="stat-highlight text-xl ml-2">1500亿元</span>
                </div>
              </li>
            </ul>
          </div>

          <div className="archive-card p-8">
            <h3 className="font-serif text-xl font-semibold text-slate-800 mb-6">
              用户规模与增长
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <span className="w-8 h-8 bg-slate-800 text-amber-400 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">1</span>
                <div>
                  <span className="text-slate-700">活跃用户超过</span>
                  <span className="stat-highlight text-xl ml-2">3000万</span>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="w-8 h-8 bg-slate-800 text-amber-400 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">2</span>
                <div>
                  <span className="text-slate-700">年增长率 </span>
                  <span className="stat-highlight text-xl ml-2">20%+</span>
                  <span className="text-slate-500 ml-2">需求持续旺盛</span>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="w-8 h-8 bg-slate-800 text-amber-400 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">3</span>
                <div>
                  <span className="text-slate-700">酒店合作成重要渠道，占比持续提升</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* 数据来源 */}
        <div 
          className={`mt-8 text-center text-sm text-slate-400 transition-all duration-700 delay-600 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          数据来源：艾瑞咨询《2025年中国本地生活服务行业研究报告》、QYResearch《2025-2031全球与中国上门按摩市场现状及未来发展趋势》
        </div>
      </div>
    </section>
  );
}
