"use client";

import { useRef, useState, type FormEvent } from "react";
import RoundButton from "../../common/RoundButton";
import { FOOTER_CONTACT } from "../../layout/data";
import styles from "./ApplicationDialog.module.css";

const field = "block w-full min-w-0 border-b border-border-color pb-2 focus-within:border-primary";
const input = "block h-7 w-full bg-transparent text-16 outline-none";

function prepareEmail(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = `Application for ${data.get("position")}`;
  const body = [
    `Full name: ${data.get("name")}`,
    `Email: ${data.get("email")}`,
    `Current location: ${data.get("location")}`,
    `Phone: ${data.get("phone")}`,
    `Years of experience: ${data.get("experience")}`,
    "",
    data.get("coverNote"),
  ].join("\n");
  window.location.href = `mailto:${FOOTER_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function ApplicationDialog({ title, positions }: { title: string; positions: string[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [position, setPosition] = useState(title);
  const [fileName, setFileName] = useState("");

  return (
    <>
      <RoundButton
        label="Apply Now"
        onClick={() => dialog.current?.showModal()}
        showLabel
        size="sm"
        variant="dark"
      />
      <dialog
        ref={dialog}
        aria-labelledby="application-title"
        data-lenis-prevent
        className={`${styles.dialog} fixed inset-0 m-auto max-h-[92dvh] w-[95vw] max-w-[1820px] overflow-y-auto overscroll-contain rounded-10 bg-white text-secondary backdrop:bg-black/60`}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <form onSubmit={prepareEmail} className="px-20 py-50 sm:px-40">
          <div className="flex items-center justify-between gap-20 border-b border-border-color pb-40">
            <h2 id="application-title" className="section-title">{position}</h2>
            <button
              aria-label="Close application"
              type="button"
              onClick={() => dialog.current?.close()}
              className="grid size-[44px] shrink-0 cursor-pointer place-items-center rounded-full border border-border-color text-primary transition-colors hover:bg-primary hover:text-white 3xl:size-[47px]"
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M1 1l16 16M17 1 1 17" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>
          </div>
          <div className="mt-80 grid gap-x-60 gap-y-30 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-130 lg:gap-y-70">
            <label className={field}>
              Full name
              <input className={input} name="name" autoComplete="name" required />
            </label>
            <label className={field}>
              Email
              <input className={input} name="email" type="email" autoComplete="email" required />
            </label>
            <label className={field}>
              Current location
              <input className={input} name="location" autoComplete="address-level2" />
            </label>
            <label className={field}>
              Phone
              <input className={input} name="phone" type="tel" autoComplete="tel" required />
            </label>
            <label className={field + " relative"}>
              Applied Position
              <span aria-hidden className="pointer-events-none absolute top-2 right-1 size-2.5 rotate-45 border-r-2 border-b-2" />
              <select
                className={input + " cursor-pointer appearance-none"}
                name="position"
                value={position}
                onChange={(event) => setPosition(event.target.value)}
              >
                {positions.map((role) => <option key={role}>{role}</option>)}
              </select>
            </label>
            <label className={field}>
              Years of experience
              <input className={input} name="experience" type="number" min="0" step="any" required />
            </label>
          </div>
          <div className="mt-30 grid gap-x-60 gap-y-30 sm:grid-cols-2 lg:mt-70 lg:gap-x-140">
            <label className={field + " relative cursor-pointer"}>
              <span className="flex items-center gap-4">
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path d="m21 11-8.5 8.5a6.4 6.4 0 0 1-9-9l8-8a4.3 4.3 0 0 1 6 6l-8 8a2.1 2.1 0 0 1-3-3L14 7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
                Upload Your CV
              </span>
              <span className="block truncate pt-1 text-[14px]">{fileName || "PDF, DOC, DOCX · Max 5 MB"}</span>
              <input
                className="absolute inset-0 size-full cursor-pointer opacity-0"
                type="file"
                name="cv"
                accept=".pdf,.doc,.docx"
                required
                onChange={({ currentTarget }) => {
                  const file = currentTarget.files?.[0];
                  const invalid = file && (!/\.(pdf|docx?)$/i.test(file.name) || file.size > 5 * 1024 * 1024);
                  currentTarget.setCustomValidity(invalid ? "Choose a PDF, DOC or DOCX file up to 5 MB." : "");
                  setFileName(file?.name ?? "");
                  if (invalid) currentTarget.reportValidity();
                }}
              />
            </label>
            <label className={field}>
              Cover note
              <textarea className={input + " resize-y"} name="coverNote" rows={1} maxLength={1000} />
            </label>
          </div>
          <p className="mt-30 text-16 text-text-color">
            This opens an email draft. Attach your CV in your email app before sending to {FOOTER_CONTACT.email}.
          </p>
          <RoundButton label="Submit Job Application" type="submit" variant="dark" size="sm" showLabel btnClass="mt-20" />
        </form>
      </dialog>
    </>
  );
}
