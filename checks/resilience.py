from playwright.sync_api import sync_playwright
import uuid,os
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv("CHROME"))
 ctx=b.new_context(reduced_motion='reduce')
 page=ctx.new_page()
 page.set_default_timeout(10000)
 failures=[]
 def once(route):
  failures.append(1)
  if len(failures)==1:route.fulfill(status=503,json={"ready":False})
  else:route.continue_()
 page.route("**/api/ready",once)
 page.goto("http://127.0.0.1:3000/signup")
 page.locator('input[type=email]').fill(uuid.uuid4().hex+'@example.org')
 page.locator('input[type=password]').fill(uuid.uuid4().hex)
 page.locator('input[placeholder="Full Name"]').fill('Test')
 page.route("**/api/analytics/*",lambda r:r.fulfill(status=503,json={"message":"Unavailable"}))
 page.locator('button[type=submit]').click()
 page.get_by_text("Grades unavailable.",exact=False).wait_for()
 assert len(failures)==2
 assert not page.get_by_text("No written grades yet.",exact=False).count()
 page.unroute("**/api/analytics/*")
 page.get_by_text('Retry',exact=True).first.click()
 page.get_by_text("No written grades yet.",exact=False).wait_for()
 assert any(x['httpOnly'] for x in ctx.cookies())
 page.reload()
 page.get_by_text("Campaign progress").wait_for()
 other=ctx.new_page()
 for tab in [page,other]:
  tab.goto('http://127.0.0.1:3000/?trial=files')
  tab.locator('.stack button').first.wait_for()
 for tab in [page,other]:
  with tab.expect_response(lambda res:res.url.endswith('/api/campaign') and res.request.method=='POST') as resp:
   tab.locator('.stack button').first.click()
  assert resp.value.status==(200 if tab==page else 409)
 other.get_by_text('Export copy').wait_for()
 other.on('dialog',lambda d:d.accept())
 other.get_by_text('Use server save').click()
 other.locator('.stack button').first.wait_for()
 print("Startup retry, grades error, reload and two-tab conflict passed")
