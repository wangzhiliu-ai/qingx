import { useState } from 'react';
import { X, ZoomIn, FileText } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";

interface DocumentViewerProps {
  src: string;
  alt: string;
  caption?: string;
  thumbnailHeight?: string;
  className?: string;
}

export default function DocumentViewer({ 
  src, 
  alt, 
  caption,
  thumbnailHeight = '280px',
  className = ''
}: DocumentViewerProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <div className={`group cursor-pointer ${className}`}>
          {/* 缩略图容器 */}
          <div 
            className="document-thumbnail relative"
            style={{ height: thumbnailHeight }}
          >
            <img 
              src={src} 
              alt={alt}
              className="w-full h-full object-cover object-top"
            />
            
            {/* 悬停遮罩 */}
            <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-all duration-300 flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg">
                <ZoomIn className="w-6 h-6 text-slate-800" />
              </div>
            </div>
            
            {/* 文档标签 */}
            <div className="absolute top-3 left-3 bg-slate-800/80 backdrop-blur-sm text-white text-xs px-2 py-1 rounded flex items-center gap-1">
              <FileText className="w-3 h-3" />
              <span>点击查看原件</span>
            </div>
          </div>
          
          {/* 标题 */}
          {caption && (
            <p className="mt-3 text-sm text-slate-600 text-center font-medium">
              {caption}
            </p>
          )}
        </div>
      </DialogTrigger>
      
      <DialogContent className="max-w-5xl max-h-[95vh] p-0 bg-[#f0f0f0] border-0 overflow-hidden">
        {/* 全屏查看器 */}
        <div className="relative">
          {/* 关闭按钮 */}
          <button 
            onClick={() => setIsOpen(false)}
            className="absolute top-4 right-4 z-50 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg hover:bg-white transition-colors"
          >
            <X className="w-5 h-5 text-slate-700" />
          </button>
          
          {/* 文档标题 */}
          <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
            <div>
              <h3 className="font-serif text-lg font-semibold text-slate-800">{alt}</h3>
              <p className="text-sm text-slate-500">原始扫描文件</p>
            </div>
            <a 
              href={src} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm text-slate-600 hover:text-slate-900 underline"
            >
              在新窗口打开
            </a>
          </div>
          
          {/* 文档图片 */}
          <div className="document-viewer flex justify-center">
            <img 
              src={src} 
              alt={alt}
              className="max-w-full h-auto shadow-2xl"
              style={{ maxHeight: 'calc(85vh - 80px)' }}
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
