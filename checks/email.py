from playwright.sync_api import sync_playwright
import os,uuid,time
from pathlib import Path
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROME'))
 page=b.new_page()
 page.set_default_timeout(6500)
 email=uuid.uuid4().hex+'@example.org'
 box=Path(os.environ['OUTBOX'])
 def submit():page.locator('form .auth-btn').click()
 def form(password):
  page.locator('input[type=email]').fill(email)
  page.locator('input[type=password]').fill(password)
  submit()
 def use_mail():
  for _ in range(120):
   if box.exists():break
   time.sleep(.05)
  page.goto(box.read_text());box.unlink()
  password=uuid.uuid4().hex
  page.locator('input[type=password]').fill(password)
  assert '#' not in page.url
  submit()
  page.get_by_text("Password saved.",exact=False).wait_for()
  page.goto("http://127.0.0.1:3000/login")
  form(password)
  page.get_by_text("Campaign progress").wait_for()
 page.goto("http://127.0.0.1:3000/signup")
 page.locator('input[placeholder="Full Name"]').fill('Test')
 form(uuid.uuid4().hex)
 use_mail()
 page.get_by_text("Logout",exact=True).click()
 page.get_by_text("Login",exact=True).first.click()
 page.get_by_text('Forgot password',exact=False).click()
 page.locator('input[type=email]').fill(email)
 submit()
 use_mail()
 print("Email signup, link consumption, password reset and re-login passed with a mock inbox")
