import { useEffect, useState } from "react";
import { Dialog, DialogPanel, DialogTitle, Description } from "@headlessui/react";

const STORAGE_KEY = "mobile-notice-dismissed";

export default function MobileNotice() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 767px)").matches;

    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      // if storage fails, show notice anyways
    }

    if (isMobile && !dismissed) setIsOpen(true);
  }, []);

  // useEffect(() => {
  //   if (isOpen) {
  //     setTimeout(() => {
  //       document.documentElement.style.paddingRight = '0px';
  //     }, 0);
  //   }
  // }, [isOpen]);

  const close = () => {
    setIsOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore
    }
  };

  return (
    <Dialog open={isOpen} onClose={close}>
      <div className="fixed inset-0 flex w-full items-center justify-center overflow-y-auto p-4">
        <DialogPanel transition className="max-w-xl space-y-4 bg-main/60 backdrop-blur-sm duration-300 ease-out p-8 rounded-4xl">
          <DialogTitle className="font-almarai text-hover-btnbg text-2xl font-extrabold">
            Best Viewed on Desktop
          </DialogTitle>
          <Description className="font-semibold text-pagebg text-lg font-inter">
            For the best experience, a desktop is recommended.
          </Description>
          <p className="font-inter text-gray-300 font-semibold">
            Parts of this site, like the networking animation, aren't fully
            optimized for phones yet. You're welcome to keep browsing, but some
            things may not look quite right.
          </p>
          <div className="flex gap-4 pt-4 place-content-center">
            <button
              className="hover:cursor-pointer bg-hover-main font-bold font-inter py-2 px-5 text-hover-navbg hover:bg-main hover:text-navbg rounded-full"
              onClick={close}
            >
              Okay
            </button>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}