import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#0B0D12] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full overflow-hidden ring-1 ring-white/15 shrink-0">
              <Image
                src="/bytesencrypt_logo.jpg"
                alt="BytesEncrypt"
                width={36}
                height={36}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <p className="text-base font-bold tracking-tight">BytesEncrypt</p>
              <p className="text-xs text-slate-400">
                Offensive Security · Secure Software · Live-Lab Training
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-400">
            <a href="#services" className="hover:text-white transition-colors">
              Cyber Security
            </a>
            <a href="#services" className="hover:text-white transition-colors">
              Software Development
            </a>
            <a href="#training" className="hover:text-white transition-colors">
              Training
            </a>
            <a href="#approach" className="hover:text-white transition-colors">
              Approach
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; 2026 BytesEncrypt. All rights reserved.</p>
          <p className="font-mono text-[11px] text-slate-500">
            hello@bytesencrypt.com
          </p>
        </div>
      </div>
    </footer>
  );
}
