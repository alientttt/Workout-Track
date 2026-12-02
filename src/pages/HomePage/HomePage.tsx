import { useEffect, useRef, useState } from "react";

export default function HomePage() {
  const [isOpenModalWorkspace, setisOpenModalWorkspace] = useState(false);
  const [message, setMessage] = useState("");
  const cancelButtonRef = useRef<HTMLButtonElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpenModalWorkspace) return;

    cancelButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setisOpenModalWorkspace(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpenModalWorkspace]);

  useEffect(() => {
    if (!isOpenModalWorkspace) {
      openButtonRef.current?.focus();
    }
  }, [isOpenModalWorkspace]);

  function handleOpenModalWorkspace() {
    setMessage("");
    setisOpenModalWorkspace(true);
  }

  function handleCloseModalWorkspace() {
    setisOpenModalWorkspace(false);
  }

  function handleConfirm() {
    setMessage("Tindakan berhasil dilanjutkan.");
    setisOpenModalWorkspace(false);
  }

  return (
    <main className="px-5 py-24 text-white">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl font-bold">Belajar Modal</h1>

        <p className="mt-3 text-gray-600">
          Contoh modal menggunakan React, TypeScript, dan Tailwind CSS.
        </p>

        <button
          ref={openButtonRef}
          type="button"
          onClick={handleOpenModalWorkspace}
          className="mt-6 rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          Buka modal
        </button>

        <p role="status" className="mt-5">
          {message}
        </p>
      </div>

      {isOpenModalWorkspace && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/55 p-5"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              handleCloseModalWorkspace();
              console.log("Mengklik di sekitar modal");
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            aria-describedby="modal-description"
            className="w-full max-w-[420px] rounded-2xl bg-gray-500/10 p-6 shadow-2xl"
          >
            <h2 id="modal-title" className="text-xl font-bold text-center">
              Create New Workspace
            </h2>

            <div className="mt-6 flex flex-col gap-6">
              <input
                type="text"
                className="border border-gray-500 px-4 py-2.5 rounded-lg leading-6 text-white/65"
                placeholder="New Workspace"
                autoFocus
              />

              <button
                type="button"
                onClick={handleConfirm}
                className="rounded-lg bg-blue-500 px-4 py-2.5 font-medium text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Save
              </button>

              <button
                ref={cancelButtonRef}
                type="button"
                onClick={handleCloseModalWorkspace}
                className="rounded-lg bg-gray-500/10 px-4 py-2.5 font-medium hover:bg-gray-500/20"
              >
                Cancel
              </button>
            </div>
          </section>
        </div>
      )}

      <div>
        <section className="w-full bg-gray-500/10 p-6 shadow-2xl">
          <h2>Muncul dari bawah</h2>
        </section>
      </div>
    </main>
  );
}
