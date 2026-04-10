import { useEffect, useRef, useState } from 'react';
import { Phone, Shield, TrendingUp, HandshakeIcon } from 'lucide-react';
import DocumentViewer from '@/components/DocumentViewer';

const highlights = [
  { icon: Shield, title: '零风险', desc: '风险隔离，酒店零责任' },
  { icon: TrendingUp, title: '零成本', desc: '无需投入，仅提供位置' },
  { icon: HandshakeIcon, title: '高收益', desc: '15%分成，月增收2.7万' },
];

export default function Contact() {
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
    <section id="contact" ref={sectionRef} className="py-24 bg-[#faf9f6]">
      <div className="max-w-6xl mx-auto px-6">
        {/* 标题 */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 tag mb-6">
            <HandshakeIcon className="w-4 h-4" />
            <span>TRUSTED PARTNERSHIP</span>
          </div>
          <h2 className="font-serif text-4xl font-bold text-slate-800 mb-4">
            选择倾心有约 · 选择安心合作
          </h2>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto">
            倾心有约以合规为基石，以安全为保障，与酒店携手共创双赢
          </p>
        </div>

        {/* 核心亮点 */}
        <div 
          className={`grid md:grid-cols-3 gap-6 mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="archive-card p-8 text-center"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-slate-600" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-slate-800 mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-600">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* 扫描文档展示 */}
        <div 
          className={`mb-16 transition-all duration-700 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h3 className="font-serif text-2xl font-semibold text-slate-800 mb-6 text-center">
            相关协议与文件
          </h3>
          <div className="grid md:grid-cols-4 gap-6">
            <DocumentViewer 
              src="/pdf_extract/page_017.png" 
              alt="技师安全承诺书"
              caption="注册按摩技师安全承诺书"
              thumbnailHeight="280px"
            />
            <DocumentViewer 
              src="/pdf_extract/page_021.png" 
              alt="代收代付协议书"
              caption="代收代付协议书"
              thumbnailHeight="280px"
            />
            <DocumentViewer 
              src="/pdf_extract/page_022.png" 
              alt="紧急事件处理办法"
              caption="紧急事件处理办法（第1页）"
              thumbnailHeight="280px"
            />
            <DocumentViewer 
              src="/pdf_extract/page_023.png" 
              alt="紧急事件处理办法"
              caption="紧急事件处理办法（第2页）"
              thumbnailHeight="280px"
            />
          </div>
        </div>

        {/* 联系信息 */}
        <div 
          className={`bg-slate-800 text-white rounded-xl p-12 transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* 左侧：文字信息 */}
            <div>
              <h3 className="font-serif text-3xl font-bold mb-6">
                期待与您合作
              </h3>
              <p className="text-slate-300 mb-8 leading-relaxed">
                零风险、零成本、高收益，让酒店在保障安全的前提下，轻松实现增收。立即联系我们，开启合作之旅。
              </p>
              
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 bg-amber-500/20 rounded-full flex items-center justify-center">
                  <Phone className="w-7 h-7 text-amber-400" />
                </div>
                <div>
                  <div className="text-sm text-slate-400">联系电话</div>
                  <div className="stat-highlight text-3xl text-amber-400">
                    15826005526
                  </div>
                </div>
              </div>
            </div>

            {/* 右侧：二维码 */}
            <div className="text-center">
              <DocumentViewer 
                src="/pdf_extract/page_020.png" 
                alt="倾心有约APP二维码"
                caption="扫描二维码，打开倾心有约APP"
                thumbnailHeight="280px"
              />
            </div>
          </div>
        </div>

        {/* 底部装饰 */}
        <div 
          className={`mt-16 text-center transition-all duration-700 delay-700 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="inline-flex items-center gap-2 text-slate-400">
            <div className="w-12 h-px bg-slate-300" />
            <span className="text-sm">倾心有约 · 酒店合作首选</span>
            <div className="w-12 h-px bg-slate-300" />
          </div>
        </div>
      </div>
    </section>
  );
}
