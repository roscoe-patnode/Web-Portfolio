import { useEffect, useRef, useState } from "react";
import Software from "./Software";
import Networking from "./Networking";
import { NAVBAR_H, GAP, BUTTONS_H, STAGE_TOP } from "../Constants";

const release = `calc(100vh - ${STAGE_TOP}px)`;

type View = "empty" | "software" | "networking";

function Body() {
  const [view, setView] = useState<View>("empty");
  const bodyRef = useRef<HTMLElement>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false; // don't scroll on page load
      return;
    }
      bodyRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [view]);

  const renderView = () => {
    switch (view) {
      case "software":
        return <Software />;
      case "networking":
        return <Networking />;
      case "empty":
      default:
        return <div />;
    }
  };

  return (
    <main ref={bodyRef} className="pb-[calc(100vh_-_5rem)]">
      <div className="pt-50" />
      <div className="sticky z-1 h-20" style={{ top: NAVBAR_H, height: GAP + BUTTONS_H, paddingTop: GAP }}>
        <div className="mx-auto flex h-full max-w-xl items-center justify-center gap-32">
          <button
            className="hover:cursor-pointer border-4 border-btnbg bg-main font-bold font-inter py-2 px-5 text-btnbg hover:bg-hover-main hover:text-hover-btnbg hover:border-hover-btnbg rounded-full"
            onClick={() => setView("software")}
          >
            Software
          </button>
          <button
            className="hover:cursor-pointer border-4 border-subheader bg-btnbg font-bold font-inter py-2 px-5 text-subheader hover:bg-hover-btnbg hover:text-highlight hover:border-highlight rounded-full"
            onClick={() => setView("networking")}
          >
            Networking
          </button>
        </div>
      </div>
    <div className="pt-16 -mb-[calc(100vh_-_5rem)]">{renderView()}</div>
  </main>
  );
}

export default Body;