import { useEffect, useRef, useState } from 'react';
import { HandshakeIcon, Building, Settings, TrendingUp, Calculator, CheckCircle } from 'lucide-react';

const benefits = [
  '提升客户满意度，增强服务体验',
  '增强酒店竞争力，差异化服务',
  '零成本获得增值服务收入',
];

export default function Cooperation() {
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
    <section id="cooperation" ref={sectionRef} className="py-24 bg-[#faf9f6]">
      <div className="max-w-6xl mx-auto px-6">
        {/* 标题 */}
        <div className="section-header mb-12">
          <div className="inline-flex items-center gap-2 tag mb-4">
            <HandshakeIcon className="w-4 h-4" />
            <span>COOPERATION MODEL</span>
          </div>
          <h2 className="font-serif text-4xl font-bold text-slate-800 mb-3">
            合作模式：零成本 · 高收益
          </h2>
          <p className="text-xl text-slate-500">
            简单合作，稳定增收，无需任何投入
          </p>
        </div>

        {/* 合作模式说明 */}
        <div 
          className={`grid md:grid-cols-3 gap-6 mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="archive-card p-8 text-center">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Building className="w-8 h-8 text-slate-600" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-slate-800 mb-3">
              酒店做什么？
            </h3>
            <p className="text-slate-600">
              仅提供二维码展示位置<br />
              （床头柜、写字台等）
            </p>
          </div>

          <div className="archive-card p-8 text-center">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Settings className="w-8 h-8 text-slate-600" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-slate-800 mb-3">
              平台做什么？
            </h3>
            <p className="text-slate-600">
              提供二维码物料、技术支持<br />
              技师管理、安全保障
            </p>
          </div>

          <div className="archive-card p-8 text-center bg-slate-800 text-white">
            <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-8 h-8 text-amber-400" />
            </div>
            <h3 className="font-serif text-xl font-semibold mb-3">
              收益如何分配？
            </h3>
            <p className="text-slate-300">
              通过酒店渠道码下单<br />
              酒店获得<strong className="text-amber-400">15%营业额分成</strong>
            </p>
          </div>
        </div>

        {/* 收益测算 */}
        <div 
          className={`grid lg:grid-cols-2 gap-8 mb-12 transition-all duration-700 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* 测算参数 */}
          <div className="archive-card p-8">
            <div className="flex items-center gap-3 mb-6">
              <Calculator className="w-6 h-6 text-slate-600" />
              <h3 className="font-serif text-xl font-semibold text-slate-800">
                收益测算
              </h3>
            </div>
            
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center p-4 bg-slate-50 rounded-lg">
                <div className="stat-highlight text-2xl text-slate-800">20单</div>
                <div className="text-xs text-slate-500">保守日订单</div>
              </div>
              <div className="text-center p-4 bg-slate-50 rounded-lg">
                <div className="stat-highlight text-2xl text-slate-800">300元</div>
                <div className="text-xs text-slate-500">平均客单价</div>
              </div>
              <div className="text-center p-4 bg-slate-50 rounded-lg">
                <div className="stat-highlight text-2xl text-slate-800">15%</div>
                <div className="text-xs text-slate-500">酒店分成</div>
              </div>
            </div>

            <div className="bg-slate-800 text-white p-6 rounded-lg text-center">
              <div className="text-sm text-slate-400 mb-1">月增收</div>
              <div className="stat-highlight text-5xl text-amber-400">2.7万</div>
              <div className="text-sm text-slate-400 mt-1">元</div>
            </div>
          </div>

          {/* 计算示例 */}
          <div className="archive-card p-8">
            <h3 className="font-serif text-xl font-semibold text-slate-800 mb-6">
              收益计算示例
            </h3>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-slate-100">
                <span className="text-slate-600">日订单量</span>
                <span className="font-medium text-slate-800">20单</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-100">
                <span className="text-slate-600">平均客单价</span>
                <span className="font-medium text-slate-800">300元</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-100">
                <span className="text-slate-600">日营业额</span>
                <span className="font-medium text-slate-800">6,000元</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-100">
                <span className="text-slate-600">酒店分成比例</span>
                <span className="font-medium text-slate-800">15%</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-100">
                <span className="text-slate-600">日收益</span>
                <span className="font-medium text-slate-800">900元</span>
              </div>
              <div className="flex justify-between items-center py-3 bg-slate-50 rounded-lg px-4">
                <span className="font-medium text-slate-800">月收益（30天）</span>
                <span className="stat-highlight text-2xl text-slate-800">27,000元</span>
              </div>
            </div>
          </div>
        </div>

        {/* 额外价值 */}
        <div 
          className={`archive-card p-8 transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h3 className="font-serif text-xl font-semibold text-slate-800 mb-6">
            额外价值
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            {benefits.map((benefit, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                <span className="text-slate-700">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 核心优势 */}
        <div 
          className={`mt-8 bg-slate-800 text-white p-8 rounded-lg transition-all duration-700 delay-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <TrendingUp className="w-8 h-8 text-amber-400" />
            <h4 className="font-serif text-2xl font-semibold">核心优势</h4>
          </div>
          <p className="text-center text-slate-300 max-w-3xl mx-auto">
            酒店<strong className="text-white">零成本投入</strong>，仅提供二维码展示位置，即可获得<strong className="text-white">15%营业额分成</strong>。以每天20单、客单价300元计算，酒店月增收可达<strong className="text-white">2.7万元</strong>，同时提升客户满意度和竞争力。
          </p>
        </div>
      </div>
    </section>
  );
}
