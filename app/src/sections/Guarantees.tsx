import { useEffect, useRef, useState } from 'react';
import { Shield, UserCheck, Scale, BadgeCheck, FileCheck, PhoneCall, DollarSign } from 'lucide-react';

const guarantees = [
  {
    id: 'identity',
    title: '身份保护',
    subtitle: 'IDENTITY PROTECTION',
    icon: UserCheck,
    items: [
      '技师实名认证，身份可追溯',
      '访客登记制度，记录完整',
      '背景审查严格，无犯罪记录',
    ],
  },
  {
    id: 'legal',
    title: '法律保护',
    subtitle: 'LEGAL PROTECTION',
    icon: Scale,
    items: [
      '风险隔离条款，零责任承担',
      '广告位租赁性质，不参与运营',
      '平台承担全部法律责任',
    ],
  },
  {
    id: 'brand',
    title: '品牌保护',
    subtitle: 'BRAND PROTECTION',
    icon: BadgeCheck,
    items: [
      '水牌明确标注服务来源',
      '"正规绿色服务"标识',
      '酒店形象不受影响',
    ],
  },
  {
    id: 'compliance',
    title: '合规保护',
    subtitle: 'COMPLIANCE PROTECTION',
    icon: FileCheck,
    items: [
      '营业执照齐全，合法经营',
      'ICP备案，工信部可查',
      '税务登记，依法纳税',
    ],
  },
  {
    id: 'emergency',
    title: '应急保护',
    subtitle: 'EMERGENCY PROTECTION',
    icon: PhoneCall,
    items: [
      '24小时客服热线',
      '投诉快速响应处理',
      '紧急情况及时介入',
    ],
  },
  {
    id: 'revenue',
    title: '收益保护',
    subtitle: 'REVENUE PROTECTION',
    icon: DollarSign,
    items: [
      '15%营业额分成',
      '零成本投入，稳定增收',
      '按月结算，收益有保障',
    ],
  },
];

export default function Guarantees() {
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
    <section id="guarantees" ref={sectionRef} className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* 标题 */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 tag mb-6">
            <Shield className="w-4 h-4" />
            <span>SIX GUARANTEES</span>
          </div>
          <h2 className="font-serif text-4xl font-bold text-slate-800 mb-4">
            酒店获得的六大核心保障
          </h2>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto">
            全方位守护，确保酒店零风险、零顾虑、高收益
          </p>
        </div>

        {/* 保障卡片网格 */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {guarantees.map((guarantee, index) => {
            const Icon = guarantee.icon;
            
            return (
              <div
                key={guarantee.id}
                className={`archive-card rounded-lg overflow-hidden transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* 头部 */}
                <div className="bg-slate-50 p-6 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center">
                      <Icon className="w-6 h-6 text-amber-400" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400 tracking-wider mb-1">
                        {guarantee.subtitle}
                      </div>
                      <h3 className="font-serif text-xl font-bold text-slate-800">
                        {guarantee.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* 内容 */}
                <div className="p-6">
                  <ul className="space-y-3">
                    {guarantee.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="w-5 h-5 bg-slate-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="w-1.5 h-1.5 bg-slate-600 rounded-full" />
                        </span>
                        <span className="text-slate-600 text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* 总结 */}
        <div 
          className={`bg-slate-800 text-white p-8 rounded-lg transition-all duration-700 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Shield className="w-8 h-8 text-amber-400" />
              <h4 className="font-serif text-2xl font-semibold">六大保障 · 全方位守护</h4>
            </div>
            <p className="text-slate-300 max-w-3xl mx-auto">
              倾心有约以六大核心保障，为酒店提供从身份、法律、品牌、合规、应急到收益的<strong className="text-amber-400">全方位保护</strong>，确保酒店<strong className="text-amber-400">零风险、零顾虑、高收益</strong>。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
