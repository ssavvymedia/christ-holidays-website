import Link from "next/link";

export default function DepartingFrom() {
  return (
    <section className="bg-sky/50 py-14">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-navy">Departing from Salem, Madurai or Thoothukudi</h2>
        <p className="mt-4 text-base leading-relaxed text-slate-700">
          Christ Holidays & Travels plans this trip from its{" "}
          <Link href="/locations/salem" className="font-semibold text-navy underline">
            Salem
          </Link>{" "}
          head office, its{" "}
          <Link href="/locations/madurai" className="font-semibold text-navy underline">
            Madurai
          </Link>{" "}
          branch and its{" "}
          <Link href="/locations/thoothukudi" className="font-semibold text-navy underline">
            Thoothukudi
          </Link>{" "}
          office. Tell the team your dates and how many people are travelling, and you will receive an outline to review.
        </p>
        <p className="mt-4 text-base leading-relaxed text-slate-700">
          Stays, transfers and any flights are named in the written quote. Prices, fares and visas are confirmed in that quote.
        </p>
      </div>
    </section>
  );
}
