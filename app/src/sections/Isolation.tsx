import { useEffect, useRef, useState } from 'react';
import { Lock, Scale, FileText, CheckCircle, XCircle, Building, Shield } from 'lucide-react';
import DocumentViewer from '@/components/DocumentViewer';

const hotelResponsibilities = [
  '提供二维码放置位置',
  '日常维护和检查',
  '及时通知损坏或失效',
];

const platformResponsibilities = [
  '技师管理与培训',
  '服务提供与质量',
  '安全监控与保障',
  '纠纷处理与投诉',
  '法律责任承担',
];

export default function Isolation() {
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
    <section id="isolation" ref={sectionRef} className="py-24 bg-[#faf9f6]">
      <div className="max-w-6xl mx-auto px-6">
        {/* 标题 */}
        <div className="section-header mb-12">
          <div className="inline-flex items-center gap-2 tag mb-4">
            <Lock className="w-4 h-4" />
            <span>RISK ISOLATION</span>
          </div>
          <h2 className="font-serif text-4xl font-bold text-slate-800 mb-3">
            风险隔离机制：酒店零责任
          </h2>
          <p className="text-xl text-slate-500">
            法律防火墙，确保酒店完全隔离风险
          </p>
        </div>

        {/* 合作性质说明 */}
        <div 
          className={`grid lg:grid-cols-2 gap-8 mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* 左侧：合作性质 */}
          <div className="archive-card p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
                <Building className="w-6 h-6 text-slate-600" />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold text-slate-800">
                  合作性质："广告位租赁"
                </h3>
              </div>
            </div>
            
            <p className="text-slate-600 mb-6 leading-relaxed">
              酒店与平台的合作性质为<strong className="text-slate-800">"广告位租赁"</strong>，酒店仅提供二维码展示位置，不参与平台运营：
            </p>
            
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-700">酒店只提供位置，不参与运营</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-700">就像房间里放一份杂志或宣传册</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span className="text-slate-700">平台独立承担所有运营责任</span>
              </li>
            </ul>

            <div className="mt-6 p-4 bg-slate-50 rounded-lg border border-slate-100">
              <div className="flex items-center gap-2 mb-2">
                <Scale className="w-5 h-5 text-slate-600" />
                <span className="font-medium text-slate-800">法律依据</span>
              </div>
              <p className="text-sm text-slate-600">
                根据《合同法》，双方可自由约定责任划分。协议明确约定责任边界，具有法律效力。
              </p>
            </div>
          </div>

          {/* 右侧：协议条款 */}
          <div className="archive-card p-8 border-2 border-slate-200">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center">
                <FileText className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <div className="text-sm text-slate-400">协议第6.3条</div>
                <h3 className="font-serif text-xl font-bold text-slate-800">
                  风险隔离条款
                </h3>
              </div>
            </div>
            
            <div className="bg-slate-50 p-6 rounded-lg border-l-4 border-slate-800">
              <p className="text-slate-700 leading-relaxed font-medium">
                "双方确认，本合作模式为<strong className="text-slate-800">'广告位租赁'</strong>性质，乙方仅提供二维码展示位置，<strong className="text-slate-800">不参与平台运营、不承担平台责任</strong>。平台的所有运营责任、安全监控、纠纷处理均由甲方独立承担。"
              </p>
            </div>

            <div className="mt-6 flex items-center gap-2">
              <div className="seal-badge text-sm">
                法律保障
              </div>
              <span className="text-sm text-slate-500">协议明确约定，具有法律效力</span>
            </div>
          </div>
        </div>

        {/* 扫描文档展示 */}
        <div 
          className={`mb-12 transition-all duration-700 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h3 className="font-serif text-xl font-semibold text-slate-800 mb-6">
            合作协议原件
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <DocumentViewer 
              src="/pdf_extract/page_010.png" 
              alt="广告推广协议（第1页）"
              caption="广告推广协议 - 风险隔离条款"
              thumbnailHeight="320px"
            />
            <DocumentViewer 
              src="/pdf_extract/page_011.png" 
              alt="广告推广协议（第2页）"
              caption="广告推广协议 - 补充条款与签章"
              thumbnailHeight="320px"
            />
          </div>
        </div>

        {/* 责任边界划分 */}
        <div 
          className={`grid md:grid-cols-2 gap-6 transition-all duration-700 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* 酒店责任 */}
          <div className="archive-card p-6">
            <div className="flex items-center gap-3 mb-4">
              <Building className="w-6 h-6 text-slate-500" />
              <h4 className="font-serif text-lg font-semibold text-slate-800">
                酒店责任
              </h4>
            </div>
            <ul className="space-y-2">
              {hotelResponsibilities.map((item, idx) => (
                <li key={idx} className="flex items-center gap-2 text-slate-600">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* 平台责任 */}
          <div className="archive-card p-6 bg-slate-50">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-6 h-6 text-slate-700" />
              <h4 className="font-serif text-lg font-semibold text-slate-800">
                平台责任
              </h4>
            </div>
            <ul className="space-y-2">
              {platformResponsibilities.map((item, idx) => (
                <li key={idx} className="flex items-center gap-2 text-slate-600">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 核心优势 */}
        <div 
          className={`mt-8 grid grid-cols-3 gap-4 transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="text-center p-6 bg-white rounded-lg border border-slate-100">
            <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <CheckCircle className="w-7 h-7 text-green-600" />
            </div>
            <div className="font-serif text-lg font-semibold text-slate-800">法律防火墙</div>
            <div className="text-sm text-slate-500">协议明确约定</div>
          </div>
          <div className="text-center p-6 bg-white rounded-lg border border-slate-100">
            <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <XCircle className="w-7 h-7 text-green-600" />
            </div>
            <div className="font-serif text-lg font-semibold text-slate-800">零责任承担</div>
            <div className="text-sm text-slate-500">酒店不承担运营责任</div>
          </div>
          <div className="text-center p-6 bg-white rounded-lg border border-slate-100">
            <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Lock className="w-7 h-7 text-green-600" />
            </div>
            <div className="font-serif text-lg font-semibold text-slate-800">风险完全隔离</div>
            <div className="text-sm text-slate-500">平台独立承担</div>
          </div>
        </div>
      </div>
    </section>
  );
}
