// GET COOKIE TOKEN

import { $CookieToken } from "@/app/api/pixel/route";

export const getCookie = async () => {
    const $cookieToken: $CookieToken = await (await fetch('/api/ck', { method: 'POST', credentials: 'include' })).json();

    if(!$cookieToken.ok) throw Error;
    
    return $cookieToken;
}