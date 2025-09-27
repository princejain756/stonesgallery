import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type Props = React.ImgHTMLAttributes<HTMLImageElement> & {
  wrapperClassName?: string;
};

export default function ProgressiveImg({ className, wrapperClassName, onLoad, ...props }: Props) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if ((props as any).loading === "eager") setLoaded(true);
  }, [props]);

  return (
    <div className={cn("relative overflow-hidden", wrapperClassName)}>
      {/* shimmer placeholder */}
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-muted/40 via-muted/60 to-muted/40" aria-hidden="true" />
      )}
      <img
        {...props}
        className={cn(
          "block w-full h-full object-cover transition-[filter,transform,opacity] duration-500",
          loaded ? "opacity-100 blur-0" : "opacity-80 blur-sm",
          className,
        )}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
      />
    </div>
  );
}

