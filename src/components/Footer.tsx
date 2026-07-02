export function Footer() {
  return (
    <footer className="mt-10 bg-neutral-100 px-4 py-6 text-sm text-neutral-600">
      <p className="font-semibold text-neutral-800">
        Garage2AFH LLC • Kent/Auburn/Tumwater/Puyallup Focus • Washington State AFH Specialists
      </p>
      <p className="mt-2">
        Built for real estate investors, contractors, and AFH administrators ready to scale compliantly and profitably.
      </p>
      <p className="mt-4 text-xs text-neutral-400">
        © {new Date().getFullYear()} Garage2AFH LLC. All rights reserved.
      </p>
    </footer>
  );
}
