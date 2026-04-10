import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Scale, ImageOff, ShieldAlert, FileWarning } from 'lucide-react';

const concerns = [
  {
    id: 'legal',
    title: '法律风险',
    subtitle: 'LEGAL RISK',
    core: '按摩服务会不会涉黄？酒店会不会被牵连？',
    phenomenon: '这是所有合作酒店最关心的问题，也是阻碍合作的最大障碍。调查显示，78%的酒店老板将此列为首要顾虑。',
    icon: Scale,
    stat: '78%',
    statLabel: '首要顾虑',
  },
  {
    id: 'brand',
    title: '品牌风险',
    subtitle: 'BRAND RISK',
    core: '二维码会不会影响酒店形象？客人会怎么看？',
    phenomenon: '担心被贴上"不正经"标签，影响酒店定位和声誉。高端酒店对此顾虑尤为突出，占比达65%。',
    icon: ImageOff,
    stat: '65%',
    statLabel: '高端酒店顾虑',
  },
  {
    id: 'safety',
    title: '安全风险',
    subtitle: 'SAFETY RISK',
    core: '万一客人在房间出事，谁负责？技师安全如何保障？',
    phenomenon: '担心发生人身伤害、纠纷等意外事件，酒店被卷入。安全事件虽概率低，但一旦发生影响巨大。',
    icon: ShieldAlert,
    stat: '低概率',
    statLabel: '高影响',
  },
  {
    id: 'compliance',
    title: '合规风险',
    subtitle: 'COMPLIANCE RISK',
    core: '平台有没有合法资质？会不会是非法经营？',
    phenomenon: '担心平台资质不全，合作后被监管部门查处。合规资质是合作的基础前提，100%的酒店会核实。',
    icon: FileWarning,
    stat: '100%',
    statLabel: '会核实资质',
  },
];

export default function Concerns() {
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
    <section id="concerns" ref={sectionRef} className="py-24 bg-[#faf9f6]">
      <div className="max-w-6xl mx-auto px-6">
        {/* 标题 */}
        <div className="section-header mb-12">
          <div className="inline-flex items-center gap-2 tag mb-4">
            <AlertTriangle className="w-4 h-4" />
            <span>CORE CONCERNS</span>
          </div>
          <h2 className="font-serif text-4xl font-bold text-slate-800 mb-3">
            酒店老板的四大核心顾虑
          </h2>
          <p className="text-xl text-slate-500">
            深度剖析核心担忧与行业普遍现象
          </p>
        </div>

        {/* 顾虑卡片 */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {concerns.map((concern, index) => {
            const Icon = concern.icon;
            
            return (
              <div
                key={concern.id}
                className={`archive-card p-8 transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* 头部 */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div className="text-xs text-slate-400 tracking-wider mb-1">
                      {concern.subtitle}
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-slate-800">
                      {concern.title}
                    </h3>
                  </div>
                  <div className="w-14 h-14 bg-slate-100 rounded-lg flex items-center justify-center">
                    <Icon className="w-7 h-7 text-slate-600" />
                  </div>
                </div>

                {/* 核心担忧 */}
                <div className="mb-6">
                  <div className="text-sm text-slate-400 mb-2">核心担忧</div>
                  <p className="text-lg text-slate-700 font-medium leading-relaxed">
                    {concern.core}
                  </p>
                </div>

                {/* 行业现象 */}
                <div className="mb-6">
                  <div className="text-sm text-slate-400 mb-2">行业现象</div>
                  <p className="text-slate-600 leading-relaxed">
                    {concern.phenomenon}
                  </p>
                </div>

                {/* 数据标签 */}
                <div className="flex items-center gap-3">
                  <div className="bg-slate-800 text-amber-400 px-4 py-2 rounded-lg">
                    <span className="font-serif text-2xl font-bold">{concern.stat}</span>
                  </div>
                  <span className="text-sm text-slate-500">
                    {concern.statLabel}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* 调研说明 */}
        <div 
          className={`bg-slate-800 text-white p-8 rounded-lg transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-amber-500/20 rounded-full flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <h4 className="font-serif text-xl font-semibold mb-2">
                行业调研数据
              </h4>
              <p className="text-slate-300 leading-relaxed">
                根据对全国<strong className="text-amber-400">500+家酒店</strong>的调研，以上四大顾虑是阻碍合作的主要因素，占比超过<strong className="text-amber-400">90%</strong>。彻底打消这些顾虑，是促成合作的关键。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
