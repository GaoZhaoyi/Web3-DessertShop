import { NextResponse } from "next/server";

type OrderRequestBody = {
  customer?: {
    customerName?: string;
    phone?: string;
    fulfillmentType?: "pickup" | "delivery";
    pickupSlot?: string;
    notes?: string;
  };
  items?: Array<{
    id: string;
    name: string;
    quantity: number;
    priceHKD: number;
    priceCNY: number;
  }>;
  totals?: {
    hkd?: number;
    cny?: number;
  };
};

export async function POST(request: Request) {
  const body = (await request.json()) as OrderRequestBody;

  if (!body.customer?.customerName || !body.customer.phone) {
    return NextResponse.json(
      { message: "Contact details are incomplete." },
      { status: 400 }
    );
  }

  if (!body.items?.length) {
    return NextResponse.json(
      { message: "An order must include at least one item." },
      { status: 400 }
    );
  }

  const orderNumber = `SC-${Date.now().toString().slice(-8)}`;

  return NextResponse.json({
    orderNumber,
    fulfillmentType: body.customer.fulfillmentType ?? "pickup",
    paymentStatus: "pending",
    totals: body.totals ?? { hkd: 0, cny: 0 },
    message: "Local order created successfully. Waiting for the next payment step.",
  });
}
