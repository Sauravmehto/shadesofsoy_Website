import type { CategoryId } from "@/types/product";

const paths: Record<CategoryId, React.ReactNode> = {
  jar: (
    <>
      <path d="M18 22h28v6H18zM20 28h24v24a6 6 0 0 1-6 6H26a6 6 0 0 1-6-6V28Z" />
      <path d="M32 22v-6M32 16c2-3 3-5 0-9-3 4-2 6 0 9Z" />
    </>
  ),
  decorative: (
    <>
      <circle cx="32" cy="32" r="5" />
      <path d="M32 27c-5-8-1-14 0-15 1 1 5 7 0 15ZM37 32c8-5 14-1 15 0-1 1-7 5-15 0ZM32 37c5 8 1 14 0 15-1-1-5-7 0-15ZM27 32c-8 5-14 1-15 0 1-1 7-5 15 0Z" />
    </>
  ),
  custom: (
    <>
      <path d="M10 34h44l-4 16a6 6 0 0 1-6 4H20a6 6 0 0 1-6-4l-4-16Z" />
      <path d="M32 34v-8M32 26c2-3 3-5 0-9-3 4-2 6 0 9Z" />
    </>
  ),
  "wax-melt": (
    <path d="M32 54C10 38 8 22 18 14c6-5 12-2 14 4 2-6 8-9 14-4 10 8 8 24-14 40Z" />
  ),
  "add-on": (
    <>
      <path d="M10 26h44v28H10z" />
      <path d="M10 34h44" />
      <path d="M22 26c0-6 8-8 10-1M42 26c0-6-8-8-10-1" />
      <path d="M32 26v28" />
    </>
  ),
  diya: (
    <>
      <path d="M8 38h48c-2 10-10 16-24 16S10 48 8 38Z" />
      <path d="M32 38v-6M32 32c3-4 4-7 0-12-4 5-3 8 0 12Z" />
    </>
  ),
  other: (
    <>
      <path d="M24 22h16v32H24zM24 22c0-3 16-3 16 0" />
      <path d="M32 22v-5M32 17c2-3 3-4 0-8-3 4-2 5 0 8Z" />
    </>
  ),
};

export function CategoryIcon({ id, className = "" }: { id: CategoryId; className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {paths[id]}
    </svg>
  );
}
