import { useEffect, useRef, useState } from 'react';
import { Shield, UserCheck, FileSignature, BadgeCheck, Landmark } from 'lucide-react';

const pillars = [
  {
    id: 'realname',
    number: '01',
    title: '技师实名制与访客登记',
    subtitle: 'PILLAR 01',
    icon: UserCheck,
    features: [
      { title: '身份证核验', desc: '通过官方渠道逐一核验技师身份证信息，确保身份真实' },
      { title: '健康证审核', desc: '要求技师提供有效健康证，确保身体健康、无传染病' },
      { title: '资格证书', desc: '核验按摩师资格证、康复理疗证等专业资质' },
    ],
    highlight: '100% 实名认证',
    highlightSub: '三重审核机制',
  },
  {
    id: 'commitment',
    number: '02',
    title: '技师个人承诺与合规约束',
    subtitle: 'PILLAR 02',
    icon: FileSignature,
    features: [
      { title: '签署承诺书', desc: '《注册按摩技师承诺书》承诺不违规违法、不涉黄赌毒' },
      { title: '违规处罚', desc: '违规技师立即永久封禁，涉嫌违法的移交公安机关' },
      { title: '平台担责', desc: '平台承担管理责任，与酒店无关' },
    ],
    highlight: '200+ 小时/年',
    highlightSub: '培训时长',
  },
  {
    id: 'brand',
    number: '03',
    title: '水牌标识与品牌保护',
    subtitle: 'PILLAR 03',
    icon: BadgeCheck,
    features: [
      { title: '正规绿色服务', desc: '水牌明确标注服务内容，传递合规理念' },
      { title: '非酒店运营', desc: '明确告知客户服务由第三方平台提供' },
      { title: '品牌清晰', desc: '酒店形象不受影响，客户清楚了解服务来源' },
    ],
    highlight: '品牌无损',
    highlightSub: '酒店形象保护',
  },
  {
    id: 'qualification',
    number: '04',
    title: '平台合法资质与备案',
    subtitle: 'PILLAR 04',
    icon: Landmark,
    features: [
      { title: '营业执照', desc: '统一社会信用代码：91500000MAD7UC8H3T' },
      { title: 'ICP备案', desc: '工信部ICP备案合法平台，可在官网查询' },
      { title: '风险隔离', desc: '协议约定酒店仅提供位置，不承担技师责任' },
    ],
    highlight: '100% 资质齐全',
    highlightSub: '官网可查',
  },
];

export default function Pillars() {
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
    <section id="pillars" ref={sectionRef} className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* 标题 */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 tag mb-6">
            <Shield className="w-4 h-4" />
            <span>FOUR PILLARS</span>
          </div>
          <h2 className="font-serif text-4xl font-bold text-slate-800 mb-4">
            四大保障支柱 · 构建安全防线
          </h2>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto">
            四位一体的风险防护体系，从源头到过程、从技师到平台、从法律到品牌
          </p>
        </div>

        {/* 支柱卡片 */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            
            return (
              <div
                key={pillar.id}
                className={`archive-card rounded-lg overflow-hidden transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* 头部 */}
                <div className="bg-slate-50 p-6 border-b border-slate-100">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-slate-800 rounded-lg flex items-center justify-center">
                      <span className="font-serif text-xl font-bold text-amber-400">
                        {pillar.number}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="text-xs text-slate-400 tracking-wider">
                        {pillar.subtitle}
                      </div>
                      <h3 className="font-serif text-xl font-bold text-slate-800">
                        {pillar.title}
                      </h3>
                    </div>
                    <Icon className="w-7 h-7 text-slate-400" />
                  </div>
                </div>

                {/* 内容 */}
                <div className="p-6">
                  <div className="space-y-4 mb-6">
                    {pillar.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <span className="w-5 h-5 bg-slate-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="w-1.5 h-1.5 bg-slate-600 rounded-full" />
                        </span>
                        <div>
                          <span className="font-medium text-slate-800">{feature.title}</span>
                          <span className="text-slate-500 text-sm ml-2">{feature.desc}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* 高亮数据 */}
                  <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                    <div className="bg-slate-800 text-amber-400 px-4 py-2 rounded-lg">
                      <span className="font-serif text-lg font-bold">{pillar.highlight}</span>
                    </div>
                    <span className="text-sm text-slate-500">{pillar.highlightSub}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 总结 */}
        <div 
          className={`bg-slate-800 text-white p-8 rounded-lg transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Shield className="w-8 h-8 text-amber-400" />
            <h4 className="font-serif text-2xl font-semibold">
              四位一体的风险防护体系
            </h4>
          </div>
          <p className="text-center text-slate-300 max-w-3xl mx-auto">
            四大保障支柱相互支撑、层层递进，从源头到过程、从技师到平台、从法律到品牌，构建起完整的安全防线，确保酒店<strong className="text-amber-400">零风险、零责任、零顾虑</strong>。
          </p>
        </div>
      </div>
    </section>
  );
}
