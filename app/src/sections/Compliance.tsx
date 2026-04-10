import { useEffect, useRef, useState } from 'react';
import { FileCheck, Building, Globe, Receipt, Shield } from 'lucide-react';
import DocumentViewer from '@/components/DocumentViewer';

const qualifications = [
  {
    id: 'license',
    title: '营业执照',
    icon: Building,
    content: '统一社会信用代码：91500000MAD7UC8H3T',
    details: ['经营范围：按摩服务、健康管理、互联网信息服务', '营业执照状态：正常存续'],
  },
  {
    id: 'domain',
    title: '域名注册证书',
    icon: Globe,
    content: '国际顶级域名注册证书',
    details: ['域名：qingchengyy.com', '注册人：重庆易达汇润网络科技有限公司', '有效期：2024-01-02 至 2026-01-02'],
  },
  {
    id: 'icp',
    title: '工信部ICP备案',
    icon: Shield,
    content: '渝ICP备2024019327号',
    details: ['合法互联网信息服务资质', '可在工信部官网查询验证', '符合国家互联网监管要求'],
  },
  {
    id: 'tax',
    title: '税务登记',
    icon: Receipt,
    content: '依法纳税，税务合规',
    details: ['已办理税务登记', '按规定开具发票', '税务合规'],
  },
];

export default function Compliance() {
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
    <section id="compliance" ref={sectionRef} className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* 标题 */}
        <div className="section-header mb-12">
          <div className="inline-flex items-center gap-2 tag mb-4">
            <FileCheck className="w-4 h-4" />
            <span>COMPLIANCE CERTIFICATION</span>
          </div>
          <h2 className="font-serif text-4xl font-bold text-slate-800 mb-3">
            平台合规资质：合法经营有保障
          </h2>
          <p className="text-xl text-slate-500">
            资质齐全，真实有效，可在相关部门官网查询验证
          </p>
        </div>

        {/* 资质卡片 */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {qualifications.map((item, index) => {
            const Icon = item.icon;
            
            return (
              <div
                key={item.id}
                className={`archive-card p-6 transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-7 h-7 text-slate-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-serif text-xl font-semibold text-slate-800 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-slate-700 font-medium mb-3">
                      {item.content}
                    </p>
                    <ul className="space-y-1">
                      {item.details.map((detail, idx) => (
                        <li key={idx} className="text-sm text-slate-500 flex items-center gap-2">
                          <span className="w-1 h-1 bg-slate-400 rounded-full" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 扫描文档展示 */}
        <div 
          className={`transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h3 className="font-serif text-2xl font-semibold text-slate-800 mb-6">
            资质证书原件展示
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            <DocumentViewer 
              src="/pdf_extract/page_010.png" 
              alt="营业执照"
              caption="营业执照"
              thumbnailHeight="360px"
            />
            <DocumentViewer 
              src="/pdf_extract/page_013.png" 
              alt="域名注册证书"
              caption="国际顶级域名注册证书"
              thumbnailHeight="360px"
            />
            <DocumentViewer 
              src="/pdf_extract/page_014.png" 
              alt="ICP备案信息"
              caption="工信部ICP备案"
              thumbnailHeight="360px"
            />
          </div>
        </div>

        {/* 底部强调 */}
        <div 
          className={`mt-12 bg-slate-800 text-white p-8 rounded-lg text-center transition-all duration-700 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Shield className="w-8 h-8 text-amber-400" />
            <h4 className="font-serif text-2xl font-semibold">资质齐全 · 合法经营</h4>
          </div>
          <p className="text-slate-300 max-w-2xl mx-auto">
            倾心有约平台具备完整的合法经营资质，所有证件齐全、真实有效，可在相关部门官网查询验证。
          </p>
          <div className="flex justify-center gap-12 mt-6">
            <div className="text-center">
              <div className="stat-highlight text-4xl text-amber-400">100%</div>
              <div className="text-sm text-slate-400">资质齐全</div>
            </div>
            <div className="text-center">
              <div className="stat-highlight text-4xl text-amber-400">可查</div>
              <div className="text-sm text-slate-400">官网验证</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
