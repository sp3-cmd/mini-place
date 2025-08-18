import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/libs/prisma";
import { broadcastNewMessage } from "@/sseHub";
import Pusher from "pusher";
import { Square } from "@/app/components/Canvas";

const pusher = new Pusher({
    appId: '2038076',
    key: '8489054707b7efc8fccb',
    secret: '84b2b85317afc4316382',
    cluster: 'sa1',
    useTLS: true
})

export interface $DataPost {
    squares: Square[]
    tk: $CookieToken;

    id?: string;
}

interface $POST {
    data: $DataPost;
}

export interface $CookieToken {
    tk: string;
    ok: boolean;
}


export const GET = async () => {
    const pixels = await prisma.canvas.findMany()
    
    return NextResponse.json({
        items: pixels
    })
}

export const POST = async ($req: NextRequest) => {
    try{
        const body: $POST = await $req.json();
        const { squares, tk } = body.data;

        for(let i = 0; i < squares.length; i++) {
            squares[i].tk = tk.tk;
        }

    if(tk.ok) {
        
    // with that we create one data
    // await prisma.canvas.create({
    //     //@ts-expect-error error => unxpct
    //     data: squares
    // });

    // with that we can create many data
    const formatedSquare = squares.map(s => ({
        x: String(s.x),
        y: String(s.y),
        color: s.color,
        tk: s.tk
    }))

    await prisma.canvas.createMany({
        data: formatedSquare
    })

    // Issue

    await pusher.trigger('px-channel', 'new-pixel', {
        pixel: body.data
    })

    return NextResponse.json({
        ok: true
    })

    } else {
        throw Error();
    }
    
    }catch(err) {
        return NextResponse.json({
            error: "Ha ocurrido un error inesperado. Intenta mas tarde",
            ok: false,
            _place: 3002,
            //@ts-expect-error That is object from Instance.Prisma
            _err: err.message
        }, {status: 500})
    }
}