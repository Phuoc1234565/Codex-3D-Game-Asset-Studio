"""Concurrency acceptance. Invoke with python -B Scripts/races.py."""
from control import *
from concurrent.futures import ProcessPoolExecutor
from multiprocessing import get_context
def grab(path):
 try:
  with locks([path],task='contender',timeout=.2):return 'acquired'
 except TimeoutError:return 'blocked'
def commit(j):
 try:publish(j);return 'published'
 except FileExistsError:return 'blocked'
def run(d):
 d.mkdir(parents=True,exist_ok=True)
 result={}
 def journal(asset,attempt,version='v001',prev=None):
  p=d/attempt;t=p/'stage';t.mkdir(parents=True)
  write(t/'asset.json',dict(id=asset,clip=['Idle'],source='v2',meshes=343))
  j=p/'txn.json';write(j,dict(root=rel(d),catalog=rel(d/'catalog.json'),dest=f'out/{asset}/{version}',stage='stage',hashes=tree(t),id=asset,version=version,status='verified',record=read(t/'asset.json'),previous=prev))
  return j
 def rejects(fn):
  try:fn()
  except (ValueError,TimeoutError,InterruptedError) as e:return str(e)
  raise AssertionError('accepted')
 with ProcessPoolExecutor(2,mp_context=get_context('spawn')) as pool:
  target=d/'Hero.blend'
  with locks([target],task='hold'):
   for p,label in [(target,'file'),(d/'hERO.BLEND','case'),(d,'parent'),(target/'child','child')]:
    result[label]=pool.submit(grab,p).result()
    assert result[label]==('acquired' if label=='case' and key(p)!=key(target) else 'blocked')
   assert pool.submit(grab,d/'free').result()=='acquired'
  assert pool.submit(grab,target).result()=='acquired'
  jobs=[journal(a,a) for a in 'ab']
  result['parallel']=list(pool.map(commit,jobs));assert len(read(d/'catalog.json')['assets'])==2
  parallel=read(d/'catalog.json')
  for a in 'ab':
   p=journal(a,a+'s');q=read(p);q.update(root=rel(d/'serial'),catalog=rel(d/'serial/catalog.json'));write(p,q);publish(p)
  result['same']=parallel==read(d/'serial/catalog.json');assert result['same']
  result['sameVersion']=list(pool.map(commit,[journal('x',k) for k in ['x1','x2']]))
  assert sorted(result['sameVersion'])==['blocked','published']
  j=journal('a','resume','v002','v001')
  result['crash']=rejects(lambda:publish(j,True));assert read(d/'catalog.json')['assets']['a']['current']=='v001'
  publish(j);publish(j)
  result['resume']=read(d/'catalog.json')['assets']['a']['current'];assert result['resume']=='v002'
  result['conflict']=rejects(lambda:merge_names([{'Attack':'a'},{'Attack':'b'}]))
  tmp=d/'attempt';write(tmp/'inputs/rig','old');write(tmp/'out/test','ok')
  t=dict(run_id='r',task_id='combat',role='Combat',asset_id='x',variant='x',contract_version='3',dependencies=[],attempt=1,input_hashes=tree(tmp/'inputs'))
  r=dict(t,status='submitted',outputs={'out/test':sha(tmp/'out/test')},tests=['ok'])
  verify(t,r,tmp);write(tmp/'inputs/rig','new')
  result['rig']=rejects(lambda:verify(t,r,tmp));result['late']=rejects(lambda:verify(dict(t,attempt=2),r,tmp))
  a=pool.submit(merge_names,[{'A':'foo'},{'A':'bar'}]);b=pool.submit(grab,d/'other')
  result['error']=rejects(a.result);assert b.result()=='acquired';result['other']='ok'
 write(d/'checks.json',result)
 write(d/'multi_agent_report.md','# Thử điều phối\n\nHai tiến trình Python qua ProcessPoolExecutor trên Windows. Dùng metadata kiểm thử 343 mesh, không ghép file nhị phân. So khớp bản tuần tự với song song theo ID, clip, số mesh và nguồn.\n\n'+'\n'.join('- '+k+' → '+str(v) for k,v in result.items())+'\n\nThư mục bằng chứng '+rel(d)+'\n')
 print(result)
if __name__=='__main__':run(W/'races'/uuid.uuid4().hex[:8])
