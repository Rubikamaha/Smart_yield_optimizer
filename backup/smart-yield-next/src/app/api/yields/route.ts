import { NextResponse } from "next/server";
import { getProductionYields } from "@/lib/yield-service";

export async function GET() {
    const results = await getProductionYields();

    if (!results.success) {
        return NextResponse.json(
            { success: false, error: results.error },
            { status: 500 }
        );
    }

    return NextResponse.json(results);
}
