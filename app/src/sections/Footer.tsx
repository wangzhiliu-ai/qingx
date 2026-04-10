import { FileText, Shield, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-12 bg-white border-t border-slate-100">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <FileText className="w-6 h-6 text-slate-800" />
            <span className="font-serif text-xl font-bold text-slate-800">
              倾心有约
            </span>
          </div>

          {/* 核心卖点 */}
          <div className="flex items-center gap-6 text-sm text-slate-600">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-slate-500" />
              <span>零风险保障</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-slate-500" />
              <span>15826005526</span>
            </div>
          </div>

          {/* 版权 */}
          <div className="text-sm text-slate-400">
            © 2024 倾心有约 · 酒店合作风险保障体系
          </div>
        </div>

        {/* 分隔线 */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent my-8" />

        {/* 底部信息 */}
        <div className="text-center text-xs text-slate-400">
          <p className="mb-2">
            统一社会信用代码：91500000MAD7UC8H3T | 渝ICP备2024019327号
          </p>
          <p>
            本平台具备完整合法经营资质，所有证件齐全、真实有效
          </p>
        </div>
      </div>
    </footer>
  );
}
