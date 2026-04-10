import { useEffect, useRef, useState } from 'react';
import { BookOpen, TrendingUp, AlertTriangle, Shield, Lock, FileCheck, Building, Phone, HandshakeIcon, ClipboardList } from 'lucide-react';

interface ContentItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  icon: React.ElementType;
}

const contents: ContentItem[] = [
  { id: 'market', number: '01', title: '行业机遇与市场前景', subtitle: '千亿级蓝海市场', icon: TrendingUp },
  { id: 'concerns', number: '02', title: '酒店老板的四大顾虑', subtitle: '深度剖析核心担忧', icon: AlertTriangle },
  { id: 'pillars', number: '03', title: '四大保障支柱体系', subtitle: '构建风险防护体系', icon: Shield },
  { id: 'isolation', number: '04', title: '风险隔离机制详解', subtitle: '酒店零责任', icon: Lock },
  { id: 'compliance', number: '05', title: '平台合规资质证明', subtitle: '合法经营有保障', icon: FileCheck },
  { id: 'benchmark', number: '06', title: '行业标杆案例借鉴', subtitle: '东郊到家合规实践', icon: Building },
  { id: 'guarantees', number: '07', title: '酒店六大核心保障', subtitle: '全方位守护', icon: Shield },
  { id: 'cooperation', number: '08', title: '合作模式与收益分析', subtitle: '零成本高收益', icon: HandshakeIcon },
  { id: 'process', number: '09', title: '合作流程与签约', subtitle: '简单四步启动', icon: ClipboardList },
  { id: 'contact', number: '10', title: '联系我们', subtitle: '期待与您合作', icon: Phone },
];

export default function Contents() {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.getAttribute('data-index'));
          if (entry.isIntersecting) {
            setVisibleItems((prev) => new Set([...prev, index]));
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -50px 0px' }
    );

    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="contents" className="py-24 bg-[#faf9f6]">
      <div className="max-w-5xl mx-auto px-6">
        {/* 标题 */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 tag mb-6">
            <BookOpen className="w-4 h-4" />
            <span>目录</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            CONTENTS
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto" />
        </div>

        {/* 目录网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {contents.map((item, index) => {
            const Icon = item.icon;
            const isVisible = visibleItems.has(index);
            
            return (
              <div
                key={item.id}
                ref={(el) => { itemRefs.current[index] = el; }}
                data-index={index}
                onClick={() => scrollToSection(item.id)}
                className={`group cursor-pointer archive-card p-5 transition-all duration-500 hover:border-amber-400 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div className="flex items-center gap-4">
                  {/* 编号 */}
                  <div className="flex-shrink-0 w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center group-hover:bg-slate-800 transition-colors">
                    <span className="font-serif text-xl font-bold text-slate-600 group-hover:text-amber-400 transition-colors">
                      {item.number}
                    </span>
                  </div>
                  
                  {/* 内容 */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Icon className="w-4 h-4 text-slate-400 group-hover:text-amber-500 transition-colors" />
                      <h3 className="font-serif text-lg font-semibold text-slate-800 group-hover:text-slate-900 transition-colors">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-500">
                      {item.subtitle}
                    </p>
                  </div>
                  
                  {/* 箭头 */}
                  <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-amber-500 text-lg">→</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
