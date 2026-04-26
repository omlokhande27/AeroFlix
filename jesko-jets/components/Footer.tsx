export default function Footer() {
  return (
    <footer className="py-12 px-8 md:px-24 bg-void border-t border-ash/30">
      <div className="flex flex-col md:flex-row items-start md:items-center
                      justify-between gap-6">
        <div>
          <p className="font-display text-lg tracking-ultra text-ivory">AEROFLIX</p>
          <p className="font-body text-[10px] tracking-ultra text-silver/40 uppercase mt-1">
            Private Aviation · Est. MMXXIII
          </p>
        </div>
        <p className="font-body text-xs text-silver/30 tracking-wide">
          © {new Date().getFullYear()} AEROFLIX. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
