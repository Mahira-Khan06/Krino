from rooms import solve
import os,uuid
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROME'))
 page=b.new_page(viewport={'width':1180,'height':760},reduced_motion='reduce')
 page.set_default_timeout(5500)
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('console',lambda m:print(m.text[:180]) if m.type=='error' else None)
 page.goto('http://127.0.0.1:3000/')
 def click(s):page.get_by_text(s,exact=True).first.click()
 def wait(s):page.get_by_text(s,exact=True).first.wait_for()
 def shot(s):page.wait_for_timeout(200);page.screenshot(path='/tmp/member'+s+'.png')
 click('Sign Up')
 mail=uuid.uuid4().hex+'@example.org';password=uuid.uuid4().hex
 def credentials():
  page.locator('input[type=email]').fill(mail)
  page.locator('input[type=password]').fill(password)
  page.locator('button[type=submit]').click()
 page.locator('input[placeholder="Full Name"]').fill('Learner')
 credentials()
 wait('Campaign progress');shot('home');page.reload();wait('Campaign progress');click('Precedent finder');page.locator('input[type=search]').fill('copyright');assert page.locator('.folio').count()==1;click('Dashboard');click('Classroom');wait('My assignments')
 click('Play');click('Enter office');click('Case files')
 assert page.locator('.stack button').count()==8
 for j,i in enumerate([0,1,3,5,2,4,6]):
  page.locator('.stack button').nth(j).click();click('Investigate')
  solve(page,i)
  def hearing(choices):
   click('Press witness');click('Present evidence')
   click(['Hall camera','Lobby camera','Railing fracture','Wire receipt','Newspaper','Signed rider','Draft archive'][i])
   click('Closing argument')
   for k,choice in enumerate(choices):
    page.locator('.stack button').nth(choice).click();click('Next step' if k<2 else 'Hear verdict')
  if i==0:
   hearing([1,0,0]);wait('REVISION NEEDED');click('Retry hearing')
  hearing([[0,1,1],[1,0,0],[1,1,0],[0,0,1],[0,1,0],[1,0,0],[0,1,1]][i])
  wait('✓ CASE CLEARED');click('Case files')
 page.wait_for_timeout(700);click('Logout');click('Login');credentials()
 wait('Campaign progress')
 assert page.get_by_text('✓ CASE CLEARED · 100%',exact=True).count()==7
 click('Learn')
 for step in range(4):
  page.locator('textarea').fill('Written argument '+str(step))
  if step<3:click('Next step →')
 click('Review before AI grading →')
 wait('Submit for Judgment')
 assert 'Written argument 3' in page.locator('textarea').input_value()
 click('Submit for Judgment');wait('Score 80/100')
 click('Analytics');wait('Skill Breakdown');shot('chart')
 click('Flashcards');click('IPC');wait('1 / 12')
 click('AI Tools');page.locator('.kit nav button').nth(3).click();click('Use my facts');wait('Add')
 for n in range(4):
  page.locator('.kit nav button').nth(n).click()
  with page.expect_response('**/api/ai/tools') as resp:
   click('Analyze with AI')
  assert resp.value.ok,resp.value.status
  page.locator('.kit-note').first.wait_for()
 click('Learner');wait('Learning Summary')
 click('Logout');wait('Login')
 print('Member flows passed',errors)
 assert not errors
 b.close()
