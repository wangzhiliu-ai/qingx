import { useEffect, useRef, useState } from 'react';
import { ClipboardList, MessageSquare, FileSignature, QrCode, Rocket, AlertCircle, Clock, CheckCircle } from 'lucide-react';

const steps = [
  {
    id: 'discuss',
    number: '1',
    title: '初步洽谈',
    icon: MessageSquare,
    duration: '1-2天',
    items: [
      '了解酒店基本情况',
      '介绍平台服务与合作模式',
      '提供《法律合规声明》等资料',
      '解答酒店疑问与顾虑',
    ],
  },
  {
    id: 'sign',
    number: '2',
    title: '签订协议',
    icon: FileSignature,
    duration: '1天',
    items: [
      '使用标准《酒店合作推广协议》',
      '明确双方权利义务',
      '重点约定风险隔离条款',
      '双方签字盖章生效',
    ],
  },
  {
    id: 'place',
    number: '3',
    title: '放置二维码',
    icon: QrCode,
    duration: '2-3天',
    items: [
      '平台提供二维码物料',
      '酒店配合放置于客房',
      '优先位置：床头柜、写字台',
      '确保二维码清晰可见',
    ],
  },
  {
    id: 'start',
    number: '4',
    title: '开始收益',
    icon: Rocket,
    duration: '即时',
    items: [
      '客人扫码下单，服务开始',
      '系统自动统计订单数据',
      '每月结算，按时付款',
      '酒店开具发票，合规纳税',
    ],
  },
];

const notices = [
  { type: 'warning', text: '风险隔离条款必须保留：这是酒店零责任的法律保障，不可修改或删除。' },
  { type: 'info', text: '二维码位置要显眼：确保客人容易看到，提升扫码率。' },
  { type: 'info', text: '定期检查维护：发现损坏或失效及时通知平台更换。' },
  { type: 'success', text: '随时可终止：任何一方提前30天通知即可终止合作。' },
];

export default function Process() {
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
    <section id="process" ref={sectionRef} className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* 标题 */}
        <div className="section-header mb-12">
          <div className="inline-flex items-center gap-2 tag mb-4">
            <ClipboardList className="w-4 h-4" />
            <span>COOPERATION PROCESS</span>
          </div>
          <h2 className="font-serif text-4xl font-bold text-slate-800 mb-3">
            合作流程：简单四步，快速启动
          </h2>
          <p className="text-xl text-slate-500">
            5-7天即可完成全部流程，开始稳定增收
          </p>
        </div>

        {/* 流程步骤 */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            
            return (
              <div
                key={step.id}
                className={`relative archive-card rounded-lg overflow-hidden transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* 步骤编号 */}
                <div className="absolute top-4 right-4 w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center">
                  <span className="font-serif text-xl font-bold text-amber-400">{step.number}</span>
                </div>

                {/* 头部 */}
                <div className="bg-slate-50 p-6 pr-16 border-b border-slate-100">
                  <Icon className="w-8 h-8 text-slate-600 mb-3" />
                  <h3 className="font-serif text-xl font-bold text-slate-800">
                    {step.title}
                  </h3>
                </div>

                {/* 内容 */}
                <div className="p-6">
                  <ul className="space-y-2 mb-4">
                    {step.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-slate-600">
                        <span className="w-1 h-1 bg-slate-400 rounded-full mt-2 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  {/* 时间 */}
                  <div className="flex items-center gap-2 pt-4 border-t border-slate-100">
                    <Clock className="w-4 h-4 text-slate-400" />
                    <span className="text-sm text-slate-500">{step.duration}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 时间周期总览 */}
        <div 
          className={`archive-card p-8 mb-8 transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h3 className="font-serif text-xl font-semibold text-slate-800 mb-6 text-center">
            时间周期总览
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-4">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center gap-4">
                <div className="text-center">
                  <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="font-serif text-lg font-bold text-slate-700">{step.number}</span>
                  </div>
                  <div className="text-sm text-slate-600">{step.title}</div>
                  <div className="text-xs text-slate-400">{step.duration}</div>
                </div>
                {index < steps.length - 1 && (
                  <div className="text-slate-300 text-2xl">→</div>
                )}
              </div>
            ))}
            <div className="ml-4 pl-4 border-l-2 border-slate-300">
              <div className="text-sm text-slate-500">总计</div>
              <div className="stat-highlight text-2xl text-slate-800">5-7天</div>
            </div>
          </div>
        </div>

        {/* 注意事项 */}
        <div 
          className={`grid md:grid-cols-2 gap-4 transition-all duration-700 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {notices.map((notice, idx) => {
            const iconMap = {
              warning: AlertCircle,
              info: ClipboardList,
              success: CheckCircle,
            };
            const colorMap = {
              warning: 'bg-amber-50 border-amber-200 text-amber-800',
              info: 'bg-blue-50 border-blue-200 text-blue-800',
              success: 'bg-green-50 border-green-200 text-green-800',
            };
            const Icon = iconMap[notice.type as keyof typeof iconMap];
            
            return (
              <div
                key={idx}
                className={`flex items-start gap-3 p-4 rounded-lg border ${colorMap[notice.type as keyof typeof colorMap]}`}
              >
                <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span className="text-sm">{notice.text}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
