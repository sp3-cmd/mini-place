// ADD PIXELS IN DATABASE
// BODY => X (String), Y (String), COLOR (String), TK (TOKEN UNIQUE)

import { Square } from "@/app/components/Canvas";
import { getCookie } from "./cookie";

interface $pixel extends Omit<Square, 'id'>{
    tk: string;
}

interface $getAllPixels {
    items: Square[]
}

export const createPixel = async (data: $pixel[]) => {
    try {
        const body = {
            data: {
                squares: data
            }            
        }
        //@ts-expect-error XX adsad
        body.data.tk = await getCookie();
        const $call = await (await fetch('/api/pixel', { method: 'POST', body: JSON.stringify(body) })).json();
        
        if(!$call.ok) {
            throw Error; 
        } else {
            return {ok: true}
        }
    }catch(err){
        return {error: true, _message: err}
    }
}

export const getAllPixels = async () => {
    try {
        const $call  = await (await fetch('/api/pixel')).json();
        
        return $call;
    }catch(err) {
        return {error: true, _message: err, items: []}
    }
}