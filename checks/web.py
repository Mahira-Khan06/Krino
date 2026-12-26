import os,uuid
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROME'))
 ctx=b.new_context(viewport={'width':375,'height':812},reduced_motion='reduce')
 page=ctx.new_page()
 errors=[]
 page.set_default_timeout(8000)
 page.on('pageerror',lambda err:errors.append(str(err)))
 page.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
 def click(s):page.get_by_text(s,exact=True).first.click()
 page.goto('http://127.0.0.1:3000/')
 click('Puzzle lab');page.locator('.stack button').first.click()
 from rooms import solve
 for i in [0,1,3,5,2,4,6]:
  solve(page,i,True)
  if i!=6:click('Next challenge')
 click('Title')
 click('Sign Up')
 page.locator('input[placeholder="Full Name"]').fill('Student')
 page.locator('input[type=email]').fill(uuid.uuid4().hex+'@example.org')
 page.locator('input[type=password]').fill(uuid.uuid4().hex)
 page.locator('button[type=submit]').click()
 page.get_by_text('Campaign progress').wait_for()
 page.reload();page.get_by_text('Campaign progress').wait_for()
 click("Classroom");page.get_by_text("My assignments").wait_for()
 click("Cases");click("Precedent finder →")
 assert page.locator(".folio").count()==3
 assert not errors,errors
 print("Production web build, 14 mobile puzzles, login restore and navigation passed")
