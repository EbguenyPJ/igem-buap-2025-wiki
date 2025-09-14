import { SpeechBubble } from "@/components/visuals/SpeechBubble";
import { TochtliAvatar } from "@/components/visuals/TochtliAvatar";
import { cn } from "@/lib/utils";
import { DialogVector } from "@/types/dialogVector";
import { useEffect, useRef, useState } from "react";

export function TochtliDialogueUnified(props: DialogVector) {
  const { renderType } = props;

  if (renderType === "vector2") {
    return <TochtliDialogueVector2 {...props} />;
  } else if (renderType === "vector3") {
    return <TochtliDialogueVector3 {...props} />;
  } else if (renderType === "vector4") {
    return <TochtliDialogueVector4 {...props} />;
  }

  // Por defecto, si quieres un render neutral:
  return <TochtliDialogueVector1 {...props} />;
}

export function TochtliDialogueVector1({
  id,
  text1,
  avatarSrc,
  avatarAltText,
  avatar2Src,
  avatar2AltText,
  directionsTail,
  changeDirection,
}: DialogVector) {
  const [isVisible, setIsVisible] = useState(false);
  const [hasBeenVisible, setHasBeenVisible] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          setHasBeenVisible(true);
        } else if (hasBeenVisible) {
          setIsVisible(false);
        }
      },
      { threshold: 0.2, rootMargin: "-100px 0px" }
    );

    const currentRef = dialogRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [isVisible, hasBeenVisible]);

  const isDual = Boolean(avatar2Src);

  /* Layout contract:
   - Single avatar: bubble + avatar (old behavior)
   - Dual avatars: bubble centered with two avatars on each side in desktop, stacked on mobile
   - changeDirection still flips the primary layout on md+ as before
  */

  return (
    <div
      ref={dialogRef}
      className={cn(
        "-translate-x-20 gap-8 ease-in-out md:items-center md:gap-14 flex min-h-[calc(100vh-5rem)] w-full flex-col items-center justify-center opacity-0 transition-all duration-700",
        {
          //VISIBLE
          "translate-x-0 scale-100 rotate-0 opacity-100": isVisible,

          //NO VISIBLE
          "translate-x-20 scale-95 rotate-3 opacity-0": !isVisible && id % 2 === 0,
          "-translate-x-20 scale-95 -rotate-3 opacity-0": !isVisible && id % 2 !== 0,
          //"translate-x-20 scale-95 rotate-3 opacity-0": !isVisible,
          
          // keep md:flex-row or md:flex-row-reverse only for single avatar or when changeDirection is desired
        }
      )}
    >
      {isDual ? (
        // Dual avatar layout
        <div
          className={cn(
            "gap-6 md:flex-row md:items-center md:justify-center md:gap-10 flex w-full flex-col items-center justify-center",
            { "md:flex-row-reverse": changeDirection }
          )}
        >
          {/* <div className="gap-3 md:items-end flex flex-col items-center"> */}
          <TochtliAvatar
            imageSrc={avatarSrc}
            altText={avatarAltText}
            className={cn("h-40 max-h-xs md:h-56 lg:h-64", {
              "rotate-y-180": changeDirection,
            } )}
          />
          {/* </div> */}

          <SpeechBubble
            directions={directionsTail}
            className="max-w-xs text-xs font-medium md:max-w-sm md:text-sm lg:text-base text-center text-pretty"
          >
            {text1}
          </SpeechBubble>

          {/* <div className="gap-3 md:items-start flex flex-col items-center"> */}
          {avatar2Src && avatar2AltText ? (
            <TochtliAvatar
              imageSrc={avatar2Src}
              altText={avatar2AltText}
              className={cn("h-40 max-h-xs md:h-56 lg:h-64", {
                "rotate-y-180": !changeDirection,
              })}
            />
          ) : null}
          {/* </div> */}
        </div>
      ) : (
        // Single avatar: keep old markup and behavior
        <div
          className={cn(
            "gap-8 md:flex-row md:gap-14 flex w-full flex-col items-center justify-center",
            {
              "md:flex-row-reverse": changeDirection,
            }
          )}
        >
          <SpeechBubble
            directions={directionsTail}
            className="max-w-xs text-xs font-medium md:max-w-sm md:text-sm lg:text-base text-center text-pretty"
          >
            {text1}
          </SpeechBubble>

          <TochtliAvatar
            imageSrc={avatarSrc}
            altText={avatarAltText}
            className={cn("w-60 max-w-xs md:w-72 lg:w-80"/*, {
              "rotate-y-180": changeDirection,
            }*/)}
          />
        </div>
      )}
    </div>
  );
}



///////////////////////////////////////////////////


export function TochtliDialogueVector2({
  id,
  title,
  subtitle,
  text1,
  avatarSrc,
  avatarAltText,
  avatar2Src,
  avatar2AltText,
  avatar3Src,
  avatar3AltText,
}: DialogVector) {
  const [isVisible, setIsVisible] = useState(false);
  const [hasBeenVisible, setHasBeenVisible] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          setHasBeenVisible(true);
        } else if (hasBeenVisible) {
          setIsVisible(false);
        }
      },
      { threshold: 0.2, rootMargin: "-100px 0px" }
    );

    const currentRef = dialogRef.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [hasBeenVisible]);

  const isDual = Boolean(avatar2Src);


  return (
    /*<div
      ref={dialogRef}
      className={cn(
        "flex min-h-[calc(100vh-5rem)] w-full flex-col items-center justify-center gap-6 opacity-0 transition-all duration-700 ease-in-out -translate-y-10",
        {
          "translate-y-0 opacity-100 scale-100": isVisible,
          "translate-y-10 opacity-0 scale-95": !isVisible,
        }
      )}
    >*/
    
    /*<div
      ref={dialogRef}
      className={cn(
        "-translate-x-20 gap-8 ease-in-out md:items-center md:gap-14 flex min-h-[calc(100vh-5rem)] w-full flex-col items-center justify-center opacity-0 transition-all duration-700",
        {
          "translate-x-0 scale-100 rotate-0 opacity-100": isVisible,

          "translate-x-20 scale-95 rotate-3 opacity-0": !isVisible && id % 2 === 0,
          "-translate-x-20 scale-95 -rotate-3 opacity-0": !isVisible && id % 2 !== 0,
          // keep md:flex-row or md:flex-row-reverse only for single avatar or when changeDirection is desired
        }
      )}
    >*/

    <div
      ref={dialogRef}
      className={cn("gap-8 md:items-center md:gap-4 flex min-h-[calc(100vh-15rem)] w-full flex-col items-center justify-center")}
    >
      {/*ACABO DE CAMBIAR EL 100vh-5rem POR 100vh-10rem PARA REDDUCIR EL ESPACIO ENTRE ELEMENTOS, 
      PERO DEBO REDUCIR EL GAP ENTRE ELEMENTOS FLEX PARA HACER QUE TITULO-SUBTITULO-TEXT ESTEN MAS CERCA, CREO XD 
      
      TAMBIEN CAMBIE EL mdd:gap-14 POR UN GAP MENOR*/}

{/*<SpeechBubble
  directions={directionsTail}
  className="max-w-xs md:max-w-sm lg:max-w-md text-justify text-pretty"
>*/}
  {/* Título */}
  {title && title.trim() !== "" && (
    <div className="text-2xl font-bold text-left w-3/4 mb-2">{title}</div>
  )}

  {/* Subtítulo */}
  {subtitle && subtitle.trim() !== "" && (
    <div className="text-lg font-semibold text-left w-3/4 italic mb-1">{subtitle}</div>
  )}

  {/* Texto */}
{text1 && text1.trim() !== "" && (
  <div className="text-base font-medium leading-relaxed text-justify w-3/4">
    {text1.split("\n").map((line, i) => (
      <span key={i}>
        {line}
        <br />
      </span>
    ))}
  </div>
)}
{/*
  {text && text.trim() !== "" && (
    <div className="text-base font-medium leading-relaxed">{text}</div>
  )}
*/}
{/*</SpeechBubble>*/}

      {/* Imágenes abajo */}
      <div
        className={cn("flex items-center justify-center gap-6 mt-4", {
          "flex-col md:flex-row": isDual,
        })}
      >
        {avatarSrc && (
          <TochtliAvatar
            imageSrc={avatarSrc}
            altText={avatarAltText || ""}
            className="h-40 max-h-xs md:h-56 lg:h-64"
          />
        )}
        {avatar2Src && (
          <TochtliAvatar
            imageSrc={avatar2Src}
            altText={avatar2AltText || ""}
            className="h-40 max-h-xs md:h-56 lg:h-64"
          />
        )}
        {avatar3Src && (
          <TochtliAvatar
            imageSrc={avatar3Src}
            altText={avatar3AltText || ""}
            className="h-40 max-h-xs md:h-56 lg:h-64"
          />
        )}
      </div>
    </div>
  );
}


//////////////////////////////////////////////////////////////////////////////

export function TochtliDialogueVector3({
  title,
  subtitle,
  text1,
  text2,
  avatarSrc,
  avatarAltText,
  avatar2Src,
  avatar2AltText,
  highlightWords,
}: DialogVector) {
  const [isVisible, setIsVisible] = useState(false);
  const [hasBeenVisible, setHasBeenVisible] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          setHasBeenVisible(true);
        } else if (hasBeenVisible) {
          setIsVisible(false);
        }
      },
      { threshold: 0.2, rootMargin: "-100px 0px" }
    );

    const currentRef = dialogRef.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [hasBeenVisible]);

  const isDual = Boolean(avatar2Src);


  return (
    /*<div
      ref={dialogRef}
      className={cn(
        "-translate-x-20 gap-8 ease-in-out md:items-center md:gap-14 flex min-h-[calc(100vh-5rem)] w-full flex-col items-center justify-center opacity-0 transition-all duration-700",
        {
          "translate-x-0 scale-100 rotate-0 opacity-100": isVisible,

          "translate-x-20 scale-95 rotate-3 opacity-0": !isVisible && id % 2 === 0,
          "-translate-x-20 scale-95 -rotate-3 opacity-0": !isVisible && id % 2 !== 0,
          // keep md:flex-row or md:flex-row-reverse only for single avatar or when changeDirection is desired
        }
      )}
    > */
    <div
      ref={dialogRef}
      className={cn("gap-8 md:items-center md:gap-14 flex min-h-[calc(100vh-5rem)] w-full flex-col items-center justify-center")}
    >

<div
  className={cn(
    "flex w-full items-start justify-center gap-8",
    { "flex-col md:flex-row": true } // en móvil sigue vertical, en desktop horizontal
  )}
>

  <div>
  {/* Título */}
  {title && title.trim() !== "" && (
    <div className="text-2xl font-bold mb-2">{title}</div>
  )}

  {/* Subtítulo */}
  {subtitle && subtitle.trim() !== "" && (
    <div className="text-lg font-semibold italic mb-1">{subtitle}</div>
  )}

  {/* Texto */}
{text1 && text1.trim() !== "" && (
  <div className="text-base font-medium leading-relaxed text-justify max-w-xs md:max-w-sm lg:max-w-md">
    {text1.split("\n").map((line, i) => (
      <span key={i}>
        {line}
        <br />
      </span>
    ))}
  </div>
)}

{highlightWords && highlightWords.length > 0 && (
  <div className="flex flex-col items-center">
    {highlightWords.map((word, i) => (
      <span key={i} className="text-red-500 font-bold text-center">
        {word}
      </span>
    ))}
  </div>
)}

  {/* Texto */}
{text2 && text2.trim() !== "" && (
  <div className="text-base font-medium leading-relaxed text-justify max-w-xs md:max-w-sm lg:max-w-md">
    {text2.split("\n").map((line, i) => (
      <span key={i}>
        {line}
        <br />
      </span>
    ))}
  </div>
)}

</div>


      {/* Imágenes abajo */}
      <div
        className={cn("flex items-center justify-center gap-6 mt-4", {
          "flex-col md:flex-row": isDual,
        })}
      >
        {avatarSrc && (
          <TochtliAvatar
            imageSrc={avatarSrc}
            altText={avatarAltText || ""}
            className="h-40 max-h-xs md:h-56 lg:h-64"
          />
        )}
        {avatar2Src && (
          <TochtliAvatar
            imageSrc={avatar2Src}
            altText={avatar2AltText || ""}
            className="h-40 max-h-xs md:h-56 lg:h-64"
          />
        )}
      </div>
    </div>

    </div>
  );
}


export function TochtliDialogueVector4({
  id,
  title,
  subtitle,
  text1,
  avatarSrc,
  avatarAltText,
  avatar2Src,
}: DialogVector) {
  const [isVisible, setIsVisible] = useState(false);
  const [hasBeenVisible, setHasBeenVisible] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          setHasBeenVisible(true);
        } else if (hasBeenVisible) {
          setIsVisible(false);
        }
      },
      { threshold: 0.2, rootMargin: "-100px 0px" }
    );

    const currentRef = dialogRef.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [hasBeenVisible]);

  const isDual = Boolean(avatar2Src);


  return (
    <div
      ref={dialogRef}
      className={cn("gap-8 md:items-center md:gap-14 flex min-h-[calc(100vh-5rem)] w-full flex-col items-center justify-center")}
    >

<div
  className={cn(
    "flex w-full items-start justify-center gap-8",
    { "flex-col md:flex-row": true } // en móvil sigue vertical, en desktop horizontal
  )}
>

  <div>
  {/* Título */}
  {title && title.trim() !== "" && (
    <div className="text-2xl font-bold mb-2">{title}</div>
  )}

  {/* Subtítulo */}
  {subtitle && subtitle.trim() !== "" && (
    <div className="text-lg font-semibold italic mb-1">{subtitle}</div>
  )}

  {/* Texto */}
{text1 && text1.trim() !== "" && (
  <div className="text-base font-medium leading-relaxed text-justify max-w-xs md:max-w-sm lg:max-w-md">
    {text1.split("\n").map((line, i) => (
      <span key={i}>
        {line}
        <br />
      </span>
    ))}
  </div>
)}



</div>


      {/* Imágenes abajo */}
      <div
        className={cn("flex items-center justify-center gap-6 mt-4", {
          "flex-col md:flex-row": isDual,
        })}
      >
      {/* Imagen grande */}
      <img
        src={avatarSrc}
        alt={avatarAltText}
        className="w-full max-w-md rounded-2xl object-contain drop-shadow-lg"
      />

      {/* Título y subtítulo */}
      <div className="space-y-1">
        <h2 className="text-xl font-bold text-gray-900">{title}</h2>
        {/*<p className="text-sm text-gray-600">{subtitle}</p>*/}
      </div>

      </div>
    </div>

    </div>
  );
}