// Pass a brief through login without leaving its text in browser history.
const drafts=new Map();
export const remember=(id,text)=>drafts.set(id,text);
export const take=id=>drafts.get(id);
export const forget=()=>drafts.clear();
