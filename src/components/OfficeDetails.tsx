import { branches, EMAIL, officeProfiles, type Branch, type OfficeProfile } from "@/lib/site";

function hoursText(profile: OfficeProfile) {
  if (profile.hoursLabel) return profile.hoursLabel;
  if (!profile.openingHours?.length) return undefined;
  return profile.openingHours
    .map((row) => `${row.dayOfWeek.join(", ")} ${row.opens}–${row.closes}`)
    .join("; ");
}

export default function OfficeDetails({ id }: { id: Branch["id"] }) {
  const branch = branches.find((item) => item.id === id);
  if (!branch) return null;
  const profile = officeProfiles[id];
  const showAddress = Boolean(profile.streetAddress || profile.postalCode);
  const hours = hoursText(profile);
  const address = [profile.streetAddress, branch.city, profile.postalCode, "Tamil Nadu"].filter(Boolean).join(", ");

  return (
    <section className="py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-navy">Visiting the {branch.city} office</h2>
        <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-slate-700">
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
          {showAddress && <p>{address}</p>}
          {hours && <p>Hours: {hours}</p>}
          {profile.mapUrl && (
            <p>
              <a href={profile.mapUrl} className="font-semibold text-navy underline">
                Open the {branch.city} office in Google Maps
              </a>
            </p>
          )}
        </div>
        {profile.mapEmbedUrl && (
          <iframe
            src={profile.mapEmbedUrl}
            title={`Map of the Christ Holidays & Travels ${branch.city} office`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="mt-6 h-72 w-full max-w-3xl rounded-2xl border-0"
          />
        )}
      </div>
    </section>
  );
}
