// Organizers whose logo is known. An event only stores the organizer's name;
// the logo is looked up here. To add one: drop the logo into public/logos/
// and add a line below. Names must match exactly what is typed in the admin form.
export const organizers: Record<string, string> = {
  "Computing Society": "/logos/comsoc.png",
};

export function getOrganizerLogo(name?: string): string | undefined {
  if (!name) return undefined;
  return organizers[name];
}
