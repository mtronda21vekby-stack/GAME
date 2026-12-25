import {expect,test} from "@playwright/test";
import {installApiAdapter} from "./apiAdapter";

test("@off case poster arrives before preview; failed preview recovers on healthy Next",async({page})=>{
  await installApiAdapter(page);
  await page.route("**/media/game-previews/ballcrown.webm",route=>route.fulfill({status:404,body:"missing preview"}));
  await page.goto("/spatial-preview");
  await page.getByRole("button",{name:"Об игре Ballcrown",exact:true}).click();
  const detail=page.locator("#spatial-game-detail");
  await expect(detail).toHaveAttribute("data-media-arrived","false");
  await expect(detail.locator("video")).toHaveCount(0);
  await expect(detail).toHaveAttribute("data-media-arrived","true");
  await expect(detail.getByText("Статичный кадр",{exact:true})).toBeVisible();
  await detail.getByRole("button",{name:"Следующая игра →",exact:true}).click();
  await expect(detail).toHaveAttribute("data-game-id","evofish");
  await expect(detail).toHaveAttribute("data-media-arrived","true");
  const video=detail.locator("video");
  await expect(video).toHaveAttribute("src","/media/game-previews/evofish.webm");
  await expect.poll(()=>video.evaluate(node=>!(node as HTMLVideoElement).paused&&(node as HTMLVideoElement).currentTime>0)).toBe(true);
});

test("@off rapid Back/Forward retargets one case and reduced motion restores its source",async({page})=>{
  await installApiAdapter(page);
  await page.goto("/spatial-preview");
  const opener=page.getByRole("button",{name:"Об игре Quiet Valley",exact:true});
  await opener.click();
  await expect(page).toHaveURL(/#game\/quiet-valley$/);
  await page.goBack();
  await page.goForward();
  const detail=page.locator("#spatial-game-detail");
  await expect(detail).toHaveAttribute("open","");
  await expect(detail).toHaveAttribute("data-media-arrived","true");
  await expect(page.locator('[data-case-handoff="true"]')).toHaveCount(1);
  await page.emulateMedia({reducedMotion:"reduce"});
  await detail.getByRole("button",{name:"Закрыть панель и вернуться к выбранной игре",exact:true}).click();
  await expect(detail).not.toHaveAttribute("open","");
  await expect(page.locator('[data-case-handoff="true"]')).toHaveCount(0);
  await expect(opener).toBeFocused();
  await expect.poll(()=>page.evaluate(()=>document.body.style.overflow)).not.toBe("hidden");
});

test("@off rapid pointer Next retargets during its related-case fade",async({page})=>{
  await installApiAdapter(page);await page.goto("/spatial-preview");
  await page.getByRole("button",{name:"Об игре Ballcrown",exact:true}).click();
  const detail=page.locator("#spatial-game-detail");
  await expect(detail).toHaveAttribute("data-media-arrived","true");
  const next=detail.getByRole("button",{name:"Следующая игра →",exact:true});
  await next.click();await next.click();
  await expect(detail).toHaveAttribute("data-game-id","quiet-valley");
  await expect(detail).toHaveAttribute("data-media-arrived","true");
  await expect(detail.locator("video")).toHaveCount(1);
});

test("@off closing case holds native chrome and copy through the outgoing ghost",async({page})=>{
  await installApiAdapter(page);await page.goto("/spatial-preview");
  const opener=page.getByRole("button",{name:"Об игре Quiet Valley",exact:true});
  await opener.click();
  const detail=page.locator("#spatial-game-detail"),root=page.locator(".spatialPage");
  await expect(detail).toHaveAttribute("data-media-arrived","true");
  await page.goBack();
  await expect(detail).toHaveAttribute("data-phase","closing");
  await expect(root).toHaveAttribute("data-detail-open","false");
  await expect(root).toHaveAttribute("data-case-chrome-held","true");
  await expect(page.locator(".platHeader")).toBeHidden();
  await expect(page.locator('.spatialGamePanel[data-game-id="crown-front"] .spatialPanelTitle')).toBeHidden();
  await expect(page.locator('.spatialGamePanel[data-game-id="crown-front"] .spatialPanelBody')).toBeHidden();
  // Holding text must not hide the article/media or change the cover depth path.
  await expect.poll(()=>page.locator('.spatialGamePanel[data-game-id="crown-front"] .spatialPanelMedia').evaluate(node=>getComputedStyle(node).visibility)).toBe("visible");
  await expect(root).not.toHaveAttribute("data-case-chrome-held","true");
  await expect(detail).not.toHaveAttribute("data-phase","closing");
  await expect(page.locator(".platHeader")).toBeVisible();
  await expect(opener).toBeFocused();
});

test("@off closing a preview releases its media even if the old node is retained",async({page})=>{
  await installApiAdapter(page);
  await page.goto("/spatial-preview");
  expect(await page.locator("video").count()).toBe(0);
  await page.getByRole("button",{name:"Об игре Ballcrown",exact:true}).click();
  const preview=page.locator("#spatial-game-detail video");
  await expect.poll(()=>preview.evaluate(node=>(node as HTMLVideoElement).currentTime)).toBeGreaterThan(0);
  const player=await preview.elementHandle();
  await page.goBack();
  await expect(preview).toHaveCount(0);
  await expect.poll(()=>player!.evaluate(node=>{
    const video=node as HTMLVideoElement;
    return [video.isConnected,video.paused,video.hasAttribute("src"),video.readyState,video.buffered.length,video.videoWidth];
  })).toEqual([false,true,false,0,0,0]);
  await player!.dispose();
});

test("@off focus restoration must not centre a partly visible neighbour",async({page})=>{
  await installApiAdapter(page);
  await page.goto("/spatial-preview");
  const neighbour=page.locator('[data-game-id="evofish"] .spatialPanelPrimary');
  await neighbour.evaluate(()=>{
    document.querySelector(".spatialGamePanel")!.scrollIntoView({block:"center",behavior:"instant"});
  });
  await page.keyboard.press("Shift");
  const start=await page.evaluate(()=>scrollY);
  await neighbour.evaluate(element=>{
    element.dataset.returnFocus="true";
    try{element.focus({preventScroll:true});}finally{delete element.dataset.returnFocus;}
  });
  await expect(neighbour).toBeFocused();
  expect(await page.evaluate(()=>scrollY)).toBe(start);
  await neighbour.evaluate(element=>element.blur());
  await page.keyboard.press("Tab");
  await expect(page.locator(":focus")).toHaveCount(1);
});
