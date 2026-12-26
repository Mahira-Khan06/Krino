def solve(page,i,practice=False):
 def click(s):page.get_by_text(s,exact=True).first.click()
 def tap(sel,*ids):
  for j in ids:page.locator(sel).nth(j).click()
 def pin(code):
  for key in code+'✓':page.locator('.pad').get_by_text(key,exact=True).click()
 def adjust(j,key,n):
  slider=page.locator('.surface input').nth(j)
  for _ in range(n):slider.press('Arrow'+key)
 def shot(n):
  page.wait_for_timeout(260)
  page.screenshot(path='/tmp/room'+str(i)+str(n)+'.png')
 shot(0)
 if i==5:tap('.ledger',1);click('Trace route')
 if i==6:tap('.lamps button',1,6,5);click('Develop sketch')
 if i==0:
  click('Join strips')
  strips=page.locator('.strips button')
  strips.nth(0).drag_to(strips.nth(1))
  assert strips.nth(0).text_content().startswith('Camera')
  tap('.strips button',1,3,2,3)
  click('Join strips')
 if i==1:
  tap('.lamps button',0,2);click('Power up')
 if i==3:
  tap('.ledger',0,4);click('Reconcile')
 if i==2:
  tap('.ledger',2,1,0,3);click('Log times')
 if i==4:
  tap('.lamps button',1,4,6,9,14);click('Power up')
 click('Next room' if practice else 'Go to '+['East lockers','Surveillance','Glass lab','Escrow vault','Darkroom','Festival stage','Night market'][i])
 shot(1)
 if i==5:pin('1810')
 if i==6:adjust(0,'Right',5);adjust(1,'Left',3);click('Compare wings')
 if i==0:pin('0000');pin('1532')
 if i==1:adjust(0,'Right',8);click('Freeze frame')
 if i==2:adjust(0,'Right',3);adjust(1,'Left',2);adjust(2,'Right',3);click('Compare')
 if i==3:tap('.dials button',0,0,4,4,6,6,6,6,6);click('Turn handle')
 if i==4:adjust(0,'Right',5);adjust(1,'Left',4);click('Fix print');pin('1109' if practice else '1607')
 if not practice:click('Enter court')
