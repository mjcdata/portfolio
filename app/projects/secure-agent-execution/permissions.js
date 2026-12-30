/* Secure Agent Execution | v7.0
   Shared simulation data for the diagram, permission matrix, and tests. */
export const actor = 'AI agent';
export const categories = Object.freeze([{id:'workspace',label:'Workspace'},{id:'network',label:'Network'},{id:'pi',label:'Raspberry Pi'}]);
export const requests = Object.freeze([
 {id:'file',category:'workspace',label:'Create project file',target:'Workspace',allowed:true,reason:'Assigned workspace only',route:{pass:['vm','files']}},
 {id:'web',category:'network',label:'Visit public website',target:'Public internet',allowed:true,reason:'Approved outbound access',route:{pass:['vm','edge1','gate','edge2','web']}},
 {id:'deploy',category:'pi',label:'Save project file',target:'Raspberry Pi',allowed:true,reason:'Scoped development account',route:{pass:['vm','edge1','gate','edge2','server']}},
 {id:'personal',category:'workspace',label:'Read personal files',target:'Owner files',allowed:false,reason:'Outside isolated workspace',route:{stop:['vm','protected']}},
 {id:'admin',category:'network',label:'Open admin console',target:'Owner administration',allowed:false,reason:'Private network restricted',route:{pass:['vm','edge1'],stop:['gate','protected']}},
 {id:'root',category:'pi',label:'Run admin command',target:'Raspberry Pi',allowed:false,reason:'No administrator privileges',route:{pass:['vm','edge1','gate','edge2'],stop:['server']}}
]);
export function evaluate(id){return requests.find(r=>r.id===id)??null;}

export function requestsForCategory(id){return requests.filter(r=>r.category===id);}
