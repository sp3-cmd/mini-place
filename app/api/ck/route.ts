import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const POST = async () => {
  try {
    const token = 'mp' + '-' + crypto.randomUUID();
    const ck = await cookies();
    const $findToken = ck.get('tk');
    
    if ($findToken && $findToken.value) {
      return NextResponse.json({ ok: true, tk: $findToken.value })
    } else {
      ck.set('tk', token);
      return NextResponse.json({ ok: true, tk: token })
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (err) {
    return NextResponse.json({
      ok: false,
      error: 'A ocurrido un error inesperado. Por favor, intenta mas tarde.',
      _place: 3302
    }, { status: 502 })
  }
}