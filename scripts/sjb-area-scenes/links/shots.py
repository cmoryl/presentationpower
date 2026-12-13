import asyncio
from playwright.async_api import async_playwright
B="http://localhost:8080"
S={ # key: (path, hash, w, h)
 "guide":("/events/san-juan-bowl/brand-kit/guide",None,1440,900),
 "single":("/events/san-juan-bowl/brand-kit/single-colour",None,1440,960),
 "designer":("/events/san-juan-bowl/brand-kit","bowl-designer-live-files",1600,900),
 "assets":("/events/san-juan-bowl/assets",None,1440,900),
 "ticketera":("/events/san-juan-bowl/sponsors","ticketera",1440,960),
 "sharecom":("/events/san-juan-bowl/sponsors","share-com",1440,960),
 "social-sets":("/events/san-juan-bowl/social-sets",None,1600,900),
 "ready":("/events/san-juan-bowl/social","ready-to-post",1440,960),
 "reveals":("/events/san-juan-bowl/social","team-reveals",1440,900),
 "overlays":("/events/san-juan-bowl/social","frame-overlays",1440,960),
 "ads":("/events/san-juan-bowl/social","new-ads",1600,900),
 "email":("/events/san-juan-bowl/email-banners",None,1440,900),
 "sh-designer":("/share/san-juan-bowl","bowl-designer-live-files",1440,960),
 "sh-social":("/share/san-juan-bowl/social",None,1440,900),
 "sh-app":("/share/san-juan-bowl/app",None,1440,960),
 "sh-billboards":("/share/san-juan-bowl/billboards",None,1600,900),
 "sh-assets":("/share/san-juan-bowl/assets",None,1440,900),
 "billboards":("/events/san-juan-bowl/billboards",None,1440,900),
}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(headless=True)
        for k,(path,h,w,ht) in S.items():
            c=await b.new_context(viewport={"width":w,"height":ht}); pg=await c.new_page()
            try:
                await pg.goto(B+path+("#"+h if h else ""),wait_until="domcontentloaded",timeout=60000)
                await pg.wait_for_timeout(4500)
                y=None
                if h:
                    y=await pg.evaluate("(id)=>{const e=document.getElementById(id); if(!e) return null; const y=e.getBoundingClientRect().top+scrollY-70; scrollTo({top:y,behavior:'instant'}); return y}",h)
                else:
                    y=await pg.evaluate("()=>{const m=document.querySelector('main h2, main section'); const e=document.querySelector('.sjb-mh'); const y=e? e.getBoundingClientRect().bottom+scrollY-60:0; scrollTo({top:y,behavior:'instant'}); return y}")
                await pg.wait_for_timeout(2500)
                await pg.screenshot(path=f"shots/{k}.png")
                print(k,"ok",y, pg.url[-50:])
            except Exception as e: print(k,"ERR",str(e)[:100])
            await c.close()
        await b.close()
asyncio.run(main())
