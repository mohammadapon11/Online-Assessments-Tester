import Image from "next/image";

export function AppFooter() {
  return (
    <footer className="bg-[#0f172a] flex sm:flex-row flex-col sm:gap-0 gap-4 sm:items-center justify-between p-6">
      {/* Left: Powered by + Logo */}
      <div className="flex items-center gap-3">
        <span className="text-white text-sm">Powered by</span>
        <Image 
          src="images/global/footer-logo.svg" 
          alt="Akij Resource" 
          width={100} 
          height={32}
          className="h-8 w-auto"
        />
      </div>

      {/* Right: Helpline + Contact */}
      <div className="flex sm:flex-row flex-col sm:items-center gap-4 text-white text-sm">
        <span className="font-medium">Helpline</span>
        <div className="flex sm:flex-row flex-col sm:items-center gap-4">
          <div className="flex items-center gap-2">
            <Image 
              src="/images/global/call.svg" 
              alt="Phone" 
              width={16} 
              height={16}
              className="w-4 h-4"
            />
            <span>+88 01102020505</span>
          </div>
          <div className="flex items-center gap-2">
            <Image 
              src="/images/global/mail-01.svg" 
              alt="Email" 
              width={16} 
              height={16}
              className="w-4 h-4"
            />
            <span>support@akij.work</span>
          </div>
        </div>
      </div>
    </footer>
  );
}