import { NextResponse } from "next/server";

interface BookingPayload {
  name?: string;
  phone?: string;
  area?: string;
  address?: string;
  service?: string;
  capacity?: string;
  units?: string;
  date?: string;
  timeSlot?: string;
  notes?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as BookingPayload;
    const name = body.name?.trim() ?? "";
    const phone = body.phone?.replace(/\D/g, "") ?? "";
    const address = body.address?.trim() ?? "";
    const date = body.date?.trim() ?? "";

    if (name.length < 2 || phone.length < 9 || address.length < 10 || !date) {
      return NextResponse.json(
        { message: "Mohon lengkapi nama, nomor WhatsApp, tanggal, dan alamat lengkap." },
        { status: 400 }
      );
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const ticketId = `SP-${date.replace(/-/g, "")}-${randomCode}`;

    return NextResponse.json(
      {
        ok: true,
        ticketId,
        receivedAt: new Date().toISOString(),
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { message: "Format permintaan tidak valid." },
      { status: 400 }
    );
  }
}
