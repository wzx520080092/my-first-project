import { ChevronLeft, User } from 'lucide-react';

export default function Header({ title, showBack = false, showUser = false, onBack, rightIcon: RightIcon }) {
  return (
    <header className="sticky top-0 z-20 bg-background px-4 py-3 border-b border-border">
      <div className="flex items-center justify-between">
        {showBack ? (
          <button
            onClick={onBack}
            className="w-9 h-9 flex items-center justify-center text-foreground hover:bg-muted rounded-full transition-colors"
            aria-label="返回"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        ) : (
          <div className="w-9" />
        )}

        <h1 className="text-[18px] font-semibold text-foreground">{title}</h1>

        {RightIcon ? (
          <button className="w-9 h-9 flex items-center justify-center text-foreground hover:bg-muted rounded-full transition-colors">
            <RightIcon className="w-5 h-5" />
          </button>
        ) : showUser ? (
          <button className="w-10 h-10 rounded-full bg-primary-tint flex items-center justify-center text-primary">
            <User className="w-5 h-5" />
          </button>
        ) : (
          <div className="w-9" />
        )}
      </div>
    </header>
  );
}
