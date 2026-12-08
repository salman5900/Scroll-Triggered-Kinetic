"use server";

import crypto from "node:crypto";
import { desc, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db, reservations, type ReservationRecord } from "@/src/db";

export type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

export interface CreateReservationInput {
  silhouetteCode: string;
  silhouetteName: string;
  colorwayName: string;
  size: string | number;
  priceCents: number;
}

const VALID_STATUSES = ["reserved", "confirmed", "cancelled"] as const;
export type ReservationStatus = (typeof VALID_STATUSES)[number];

/**
 * Query recent reservations with explicit column selection and a bounded limit.
 */
export async function getReservations(
  limit = 25,
): Promise<ActionResult<ReservationRecord[]>> {
  const safeLimit = Math.min(Math.max(Math.trunc(limit) || 25, 1), 100);

  try {
    const rows = await db
      .select({
        id: reservations.id,
        allocationCode: reservations.allocationCode,
        silhouetteCode: reservations.silhouetteCode,
        silhouetteName: reservations.silhouetteName,
        colorwayName: reservations.colorwayName,
        size: reservations.size,
        priceCents: reservations.priceCents,
        status: reservations.status,
        createdAt: reservations.createdAt,
        updatedAt: reservations.updatedAt,
      })
      .from(reservations)
      .orderBy(desc(reservations.createdAt))
      .limit(safeLimit);

    return { ok: true, data: rows };
  } catch (error) {
    console.error("Failed to fetch reservations:", error);
    return { ok: false, error: "Unable to load reservations." };
  }
}

/**
 * Query a single reservation by its unique allocation code.
 */
export async function getReservationByCode(
  allocationCode: string,
): Promise<ActionResult<ReservationRecord | null>> {
  const trimmed = allocationCode.trim().toUpperCase();
  if (!trimmed) {
    return { ok: false, error: "Allocation code is required." };
  }

  try {
    const [row] = await db
      .select({
        id: reservations.id,
        allocationCode: reservations.allocationCode,
        silhouetteCode: reservations.silhouetteCode,
        silhouetteName: reservations.silhouetteName,
        colorwayName: reservations.colorwayName,
        size: reservations.size,
        priceCents: reservations.priceCents,
        status: reservations.status,
        createdAt: reservations.createdAt,
        updatedAt: reservations.updatedAt,
      })
      .from(reservations)
      .where(eq(reservations.allocationCode, trimmed))
      .limit(1);

    return { ok: true, data: row ?? null };
  } catch (error) {
    console.error("Failed to fetch reservation by code:", error);
    return { ok: false, error: "Unable to load reservation." };
  }
}

/**
 * Create a new silhouette reservation and revalidate affected routes.
 */
export async function createReservation(
  input: CreateReservationInput,
): Promise<ActionResult<ReservationRecord>> {
  const silhouetteCode = input.silhouetteCode?.trim();
  const silhouetteName = input.silhouetteName?.trim();
  const colorwayName = input.colorwayName?.trim();
  const size = String(input.size ?? "").trim();
  const priceCents = Math.trunc(input.priceCents);

  if (!silhouetteCode || !silhouetteName || !colorwayName || !size) {
    return {
      ok: false,
      error: "Silhouette, colorway, and size are required.",
    };
  }

  if (!Number.isFinite(priceCents) || priceCents <= 0) {
    return {
      ok: false,
      error: "Price must be a positive integer in cents.",
    };
  }

  const suffix = crypto.randomBytes(3).toString("hex").toUpperCase();
  const allocationCode = `KA-S26-${suffix}`;

  try {
    const [created] = await db
      .insert(reservations)
      .values({
        allocationCode,
        silhouetteCode,
        silhouetteName,
        colorwayName,
        size,
        priceCents,
        status: "reserved",
      })
      .returning();

    revalidatePath("/");
    revalidatePath("/archive");

    return { ok: true, data: created };
  } catch (error) {
    console.error("Failed to create reservation:", error);
    return { ok: false, error: "Unable to create reservation." };
  }
}

/**
 * Update the status of an existing reservation.
 */
export async function updateReservationStatus(
  id: number,
  status: ReservationStatus,
): Promise<ActionResult<ReservationRecord>> {
  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, error: "Valid reservation ID is required." };
  }

  if (!VALID_STATUSES.includes(status)) {
    return { ok: false, error: "Invalid reservation status." };
  }

  try {
    const [updated] = await db
      .update(reservations)
      .set({
        status,
        updatedAt: new Date(),
      })
      .where(eq(reservations.id, id))
      .returning();

    if (!updated) {
      return { ok: false, error: "Reservation not found." };
    }

    revalidatePath("/");
    revalidatePath("/archive");

    return { ok: true, data: updated };
  } catch (error) {
    console.error("Failed to update reservation status:", error);
    return { ok: false, error: "Unable to update reservation." };
  }
}

/**
 * Permanently delete a reservation by ID.
 */
export async function deleteReservation(
  id: number,
): Promise<ActionResult<{ id: number }>> {
  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, error: "Valid reservation ID is required." };
  }

  try {
    const [deleted] = await db
      .delete(reservations)
      .where(eq(reservations.id, id))
      .returning({ id: reservations.id });

    if (!deleted) {
      return { ok: false, error: "Reservation not found." };
    }

    revalidatePath("/");
    revalidatePath("/archive");

    return { ok: true, data: deleted };
  } catch (error) {
    console.error("Failed to delete reservation:", error);
    return { ok: false, error: "Unable to delete reservation." };
  }
}
