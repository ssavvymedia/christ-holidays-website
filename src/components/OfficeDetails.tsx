import { branches, EMAIL, officeProfiles, type Branch, type OfficeProfile } from "@/lib/site";

function hoursText(profile: OfficeProfile) {
  if (profile.hoursLabel) return profile.hoursLabel;
  if (!profile.openingHours?.length) return undefined;
  return profile.openingHours
    .map((row) => `${row.dayOfWeek.join(", ")} ${row.opens}–${row.closes}`)
    .join("; ");
}

function visitInfo(profile: OfficeProfile, branch: { city: string; streetAddress?: string; postalCode?: string; hours?: string; mapUrl?: string }) {
  const streetAddress = branch.streetAddress ?? profile.streetAddress;
  const postalCode = branch.postalCode ?? profile.postalCode;
  const showAddress = Boolean(streetAddress || postalCode);
  const hours = branch.hours ?? hoursText(profile);
  const address = [streetAddress, branch.city, postalCode, "Tamil Nadu"].filter(Boolean).join(", ");
  return { showAddress, hours, address, mapUrl: branch.mapUrl ?? profile.mapUrl, mapEmbedUrl: profile.mapEmbedUrl };
}

export default function OfficeDetails({ id, embedded = false }: { id: Branch["id"]; embedded?: boolean }) {
  const branch = branches.find((item) => item.id === id);
  if (!branch) return null;
  const profile = officeProfiles[id];
  const visit = visitInfo(profile, branch);
  const hasVisitInfo = visit.showAddress || Boolean(visit.hours) || Boolean(visit.mapUrl) || Boolean(visit.mapEmbedUrl);
  if (embedded && !hasVisitInfo) return null;

  const details = (
    <>
      {!embedded && (
        <>
          {profile.name && <p className="font-semibold text-navy">{profile.name}</p>}
          <p>
            Phone:{" "}
            <a href={branch.tel} className="font-semibold text-navy underline">
              {branch.display}
            </a>
          </p>
          <p>
            Email:{" "}
            <a href={`mailto:${EMAIL}`} className="font-semibold text-navy underline">
              {EMAIL}
            </a>
          </p>
        </>
      )}
      {visit.showAddress && <p>{visit.address}</p>}
      {visit.hours && <p>Hours: {visit.hours}</p>}
      {visit.mapUrl && (
        <p>
          <a href={visit.mapUrl} className="font-semibold text-navy underline">
            Open the {branch.city} office in Google Maps
          </a>
        </p>
      )}
      {visit.mapEmbedUrl && (
        <iframe
          src={visit.mapEmbedUrl}
          title={`Map of the Christ Holidays & Travels ${branch.city} office`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="mt-6 h-72 w-full max-w-3xl rounded-2xl border-0"
        />
      )}
    </>
  );

  if (embedded) return <div className="space-y-3">{details}</div>;

  return (
    <section className="py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-navy">Visiting the {branch.city} office</h2>
        <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-slate-700">{details}</div>
      </div>
    </section>
  );
}
