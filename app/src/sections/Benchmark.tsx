import { useEffect, useRef, useState } from 'react';
import { Building, Users, MapPin, TrendingUp, Award, Shield, Navigation, Share2, Umbrella } from 'lucide-react';

const stats = [
  { value: '3万+', label: '合作技师', icon: Users },
  { value: '1300万+', label: '注册用户', icon: TrendingUp },
  { value: '40+', label: '覆盖城市', icon: MapPin },
  { value: '2018', label: '成立年份', icon: Building },
];

const safetyFeatures = [
  { title: 'GPS定位', desc: '服务全程实时定位，轨迹可查', icon: Navigation },
  { title: '一键报警', desc: 'APP内置紧急求助功能', icon: Shield },
  { title: '行程分享', desc: '可分享服务行程给亲友', icon: Share2 },
  { title: '高额保险', desc: '购买公众责任险，全方位保障', icon: Umbrella },
];

export default function Benchmark() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="benchmark" ref={sectionRef} className="py-24 bg-[#faf9f6]">
      <div className="max-w-6xl mx-auto px-6">
        {/* 标题 */}
        <div className="section-header mb-12">
          <div className="inline-flex items-center gap-2 tag mb-4">
            <Building className="w-4 h-4" />
            <span>INDUSTRY BENCHMARK</span>
          </div>
          <h2 className="font-serif text-4xl font-bold text-slate-800 mb-3">
            行业标杆：东郊到家的合规实践
          </h2>
          <p className="text-xl text-slate-500">
            学习借鉴行业领先经验，确保平台合规运营
          </p>
        </div>

        {/* 东郊到家数据 */}
        <div 
          className={`bg-slate-800 text-white rounded-xl p-8 mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="flex items-center gap-3 mb-8">
            <Award className="w-8 h-8 text-amber-400" />
            <h3 className="font-serif text-2xl font-bold">东郊到家</h3>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="text-center">
                  <div className="w-12 h-12 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Icon className="w-6 h-6 text-amber-400" />
                  </div>
                  <div className="stat-highlight text-3xl text-amber-400 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-slate-400">{stat.label}</div>
                </div>
              );
            })}
          </div>

          {/* IPO信息 */}
          <div className="mt-8 p-4 bg-amber-500/10 rounded-lg border border-amber-500/20">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-amber-400" />
              <span className="font-medium text-amber-400">资本市场认可</span>
            </div>
            <p className="text-slate-300 text-sm">
              东郊到家已筹备香港IPO，计划于港交所上市。能够获得资本市场认可，说明其合规性、商业模式、管理体系均达到行业标准。
            </p>
          </div>
        </div>

        {/* 严格的技师准入机制 */}
        <div 
          className={`grid md:grid-cols-2 gap-8 mb-12 transition-all duration-700 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="archive-card p-8">
            <h4 className="font-serif text-xl font-semibold text-slate-800 mb-6">
              严格的技师准入机制
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-slate-800 text-amber-400 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">1</div>
                <div>
                  <div className="font-medium text-slate-800">实名认证+背景审查</div>
                  <div className="text-sm text-slate-500">身份证核验、无犯罪记录核查、从业经历调查</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-slate-800 text-amber-400 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">2</div>
                <div>
                  <div className="font-medium text-slate-800">技能考核</div>
                  <div className="text-sm text-slate-500">理论+实操+礼仪三重考核，确保持证上岗</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-slate-800 text-amber-400 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">3</div>
                <div>
                  <div className="font-medium text-slate-800">定期培训</div>
                  <div className="text-sm text-slate-500">每年培训时长超200小时，持续提升专业素养</div>
                </div>
              </div>
            </div>
          </div>

          <div className="archive-card p-8">
            <h4 className="font-serif text-xl font-semibold text-slate-800 mb-6">
              完善的安全保障体系
            </h4>
            <div className="grid grid-cols-2 gap-4">
              {safetyFeatures.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div key={feature.title} className="p-4 bg-slate-50 rounded-lg">
                    <Icon className="w-6 h-6 text-slate-600 mb-2" />
                    <div className="font-medium text-slate-800 text-sm">{feature.title}</div>
                    <div className="text-xs text-slate-500">{feature.desc}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 借鉴意义 */}
        <div 
          className={`bg-slate-800 text-white p-8 rounded-lg transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-amber-500/20 rounded-full flex items-center justify-center flex-shrink-0">
              <Award className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <h4 className="font-serif text-xl font-semibold mb-2">借鉴意义</h4>
              <p className="text-slate-300 leading-relaxed">
                东郊到家作为行业标杆，其严格的技师管理、完善的安全保障、合规的运营模式，为倾心有约提供了最佳实践参考。我们学习借鉴行业领先经验，确保平台合规运营、安全可靠。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
