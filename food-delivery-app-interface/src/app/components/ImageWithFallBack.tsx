import React, { useEffect, useState } from "react";

const ERROR_IMG_SRC =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop stop-color='%23fff0e6'/%3E%3Cstop offset='1' stop-color='%23ffdce8'/%3E%3C/linearGradient%3E%3CradialGradient id='p'%3E%3Cstop stop-color='%23fff'/%3E%3Cstop offset='1' stop-color='%23f8e7df'/%3E%3C/radialGradient%3E%3C/defs%3E%3Crect width='800' height='600' fill='url(%23g)'/%3E%3Ccircle cx='400' cy='300' r='185' fill='url(%23p)' stroke='%23fff' stroke-width='18'/%3E%3Cpath d='M318 338c32-88 132-119 188-46 28 37-6 95-49 106-60 15-116-7-139-60Z' fill='%23f97316' opacity='.85'/%3E%3Cpath d='M347 306c46-45 100-47 139-13' fill='none' stroke='%23fff' stroke-width='16' stroke-linecap='round' opacity='.75'/%3E%3Ccircle cx='366' cy='358' r='18' fill='%23fb7185'/%3E%3Ccircle cx='468' cy='338' r='15' fill='%2384cc16'/%3E%3Cpath d='M203 168v264M182 168v98c0 34 42 34 42 0v-98M597 168v264M575 168c0 84 44 103 44 0' fill='none' stroke='%239a6b5b' stroke-width='12' stroke-linecap='round' opacity='.55'/%3E%3C/svg%3E";

export function ImageWithFallback(props: React.ImgHTMLAttributes<HTMLImageElement>) {
  const [didError, setDidError] = useState(false);
  const { src, alt, style, className, fetchPriority, ...rest } = props;
  const setImageRef = (image: HTMLImageElement | null) => {
    if (image && fetchPriority) {
      image.setAttribute("fetchpriority", fetchPriority);
    }
  };

  useEffect(() => {
    setDidError(false);
  }, [src]);

  if (didError) {
    return (
      <img
        src={ERROR_IMG_SRC}
        alt={alt ? `${alt} image unavailable` : "Food image unavailable"}
        className={`bg-orange-50 object-cover dark:bg-zinc-800 ${className ?? ""}`}
        style={style}
        data-original-url={src}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      ref={setImageRef}
      {...rest}
      onError={() => setDidError(true)}
    />
  );
}
