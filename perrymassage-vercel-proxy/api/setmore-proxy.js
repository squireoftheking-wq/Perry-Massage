// api/setmore-proxy.js
export default async function handler(req, res) {
  const ACCESS_TOKEN = process.env.SETMORE_ACCESS_TOKEN;
  if (!ACCESS_TOKEN) {
    res.status(400).json({ error: "Missing SETMORE_ACCESS_TOKEN" });
    return;
  }

  const { selected_date, service_key, staff_key } = req.query;
  const date = selected_date || new Date().toISOString().slice(0, 10);

  const url = `https://api.setmore.com/v1/bookingapi/slots?selected_date=${date}${
    service_key ? `&service_key=${service_key}` : ""
  }${staff_key ? `&staff_key=${staff_key}` : ""}`;

  try {
    const r = await fetch(url, {
      headers: { Authorization: `Bearer ${ACCESS_TOKEN}` },
    });
    if (!r.ok) throw new Error(`Setmore API error ${r.status}`);
    const json = await r.json();

    const slots =
      (json?.data?.slots || json?.data || json?.slots || []).map((s) => ({
        start: s.start_time || s.start || s.slot_start,
        end: s.end_time || s.end || s.slot_end,
      }));

    res.setHeader("Access-Control-Allow-Origin", "*");
    res.status(200).json(slots);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
}
