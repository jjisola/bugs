import { NextResponse } from "next/server";
import { supabaseAdmin } from "../../lib/supabase-server";

// GET: list recent pings
export async function GET() {
  const { data, error } = await supabaseAdmin
    .from("pings")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(10);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data ?? []);
}

// POST: insert one ping
export async function POST() {
  const { data, error } = await supabaseAdmin
    .from("pings")
    .insert({ note: "hello" })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}
