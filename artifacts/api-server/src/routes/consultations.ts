import { Router, type IRouter } from "express";
import { z } from "zod";
import { db } from "@workspace/db";
import { consultationsTable } from "@workspace/db";
import { logger } from "../lib/logger";

const router: IRouter = Router();

const CreateConsultationBody = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  service: z.string().min(1),
  dob: z.string().min(1),
  timeOfBirth: z.string().min(1),
  ampm: z.enum(["AM", "PM"]),
  placeOfBirth: z.string().min(2),
  state: z.string().min(2),
  country: z.string().min(2),
  message: z.string().min(10),
});

async function getGeoLocation(ip: string): Promise<{
  city: string | null;
  region: string | null;
  country: string | null;
  latLng: string | null;
}> {
  const isPrivate =
    ip === "::1" ||
    ip === "127.0.0.1" ||
    ip.startsWith("192.168.") ||
    ip.startsWith("10.") ||
    ip.startsWith("172.") ||
    ip.startsWith("::ffff:127.");

  if (isPrivate) {
    return { city: null, region: null, country: null, latLng: null };
  }

  try {
    const res = await fetch(
      `http://ip-api.com/json/${ip}?fields=status,city,regionName,country,lat,lon`,
    );
    const data = (await res.json()) as {
      status: string;
      city?: string;
      regionName?: string;
      country?: string;
      lat?: number;
      lon?: number;
    };
    if (data.status === "success") {
      return {
        city: data.city ?? null,
        region: data.regionName ?? null,
        country: data.country ?? null,
        latLng: data.lat != null && data.lon != null ? `${data.lat},${data.lon}` : null,
      };
    }
  } catch (err) {
    logger.warn({ err }, "Failed to resolve geolocation");
  }

  return { city: null, region: null, country: null, latLng: null };
}

router.post("/consultations", async (req, res): Promise<void> => {
  const parsed = CreateConsultationBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.message }, "Invalid consultation body");
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const forwarded = req.headers["x-forwarded-for"];
  const rawIp = Array.isArray(forwarded)
    ? forwarded[0]
    : forwarded?.split(",")[0]?.trim() ?? req.ip ?? "unknown";

  const geo = await getGeoLocation(rawIp);

  const [record] = await db
    .insert(consultationsTable)
    .values({
      ...parsed.data,
      ipAddress: rawIp,
      locationCity: geo.city,
      locationRegion: geo.region,
      locationCountry: geo.country,
      locationLatLng: geo.latLng,
    })
    .returning();

  req.log.info({ id: record.id }, "Consultation request saved");
  res.status(201).json({ id: record.id });
});

export default router;
