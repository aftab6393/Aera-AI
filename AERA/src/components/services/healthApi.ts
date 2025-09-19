export async function fetchOutbreakAlerts() {
  try {
    const res = await fetch('https://api.odishahealth.gov.in/outbreaks'); // Example
    return await res.json();
  } catch (err) {
    console.error('Error fetching outbreak alerts:', err);
    return { alerts: [] };
  }
}

export async function fetchVaccinationSchedule(pincode: string) {
  try {
    const res = await fetch(`https://api.cowin.gov.in/api/v2/appointment/sessions/public/calendarByPin?pincode=${pincode}&date=19-09-2025`);
    return await res.json();
  } catch (err) {
    console.error('Error fetching vaccination schedule:', err);
    return { centers: [] };
  }
}
