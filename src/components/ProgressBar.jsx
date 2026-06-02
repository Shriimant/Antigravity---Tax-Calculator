export default function ProgressBar({ current, total, stepName }) {
  const dots = [];
  for (let i = 1; i <= total; i++) {
    dots.push(i);
  }

  return (
    <div className="flex items-center gap-3 w-full">
      <div className="flex items-center gap-2 shrink-0">
        <span className="text-xs font-semibold text-gray-700">Step {current} of {total}</span>
        <span className="text-gray-300 hidden sm:inline">|</span>
        <span className="text-xs text-gray-500 truncate max-w-[160px] hidden sm:inline">{stepName}</span>
      </div>
      <div className="flex items-center gap-1.5 flex-1 justify-end">
        {dots.map(i => {
          let dotClass = "w-1.5 h-1.5 bg-gray-200"; // Upcoming
          if (i < current) dotClass = "w-2 h-2 bg-indigo-600"; // Completed
          else if (i === current) dotClass = "w-2 h-2 bg-indigo-300"; // Current
          
          return (
            <div 
              key={i} 
              className={`rounded-full transition-all duration-300 ${dotClass}`}
              role="progressbar"
              aria-valuenow={i <= current ? Math.round((i/total)*100) : 0}
              aria-valuemin="0"
              aria-valuemax="100"
            />
          );
        })}
      </div>
    </div>
  )
}
