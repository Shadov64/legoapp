import { NextResponse} from "next/server";

export async function GET(request: Request) {
    const ApiKey = process.env.REBRICKABLE_API_KEY;
     if (!ApiKey) {
        return NextResponse.json({ error: "Nie znaleziono klucza API" }, { status: 500 });
     }
        
         const { searchParams } = new URL(request.url);
         const page = searchParams.get("page") || "1";
         const url = `https://rebrickable.com/api/v3/lego/sets/?key=${ApiKey}&page=${page}&page_size=9`
     try {
        const response = await fetch(url);
        const data = await response.json();

        return NextResponse.json(data);
        } catch (error) {
            return NextResponse.json({ error: "Nie udało się pobrać danych" }, { status: 500 });
     }
} 