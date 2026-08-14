window.LegacyLensData = {
  projects: [
    { id: 'atlas', name: 'Atlas ERP Legacy', tech: 'Java Monolith', available: true },
    { id: 'nova', name: 'Nova Banking Core', tech: 'COBOL / Java', available: false },
    { id: 'mercury', name: 'Mercury CRM', tech: '.NET Monolith', available: false }
  ],
  project: {
    name: 'Atlas ERP Legacy', technology: 'Java 8', architecture: 'Monolithic',
    database: 'Shared PostgreSQL', age: '11 Years', files: 218, modules: 47,
    loc: 184600, technicalDebt: 38, circularDependencies: 12, testCoverage: 61,
    readiness: 72, lastAnalyzed: '12 Aug 2026'
  },
  modules: [
    { id:'auth', name:'Authentication', category:'Platform', files:12, loc:8400, complexity:46, dependencies:3, dependents:5, coverage:84, risk:'Low', recommendation:'Keep authentication concerns isolated and formalize token/session interfaces.' },
    { id:'user', name:'User Management', category:'Core Domain', files:21, loc:14200, complexity:59, dependencies:5, dependents:4, coverage:72, risk:'Medium', recommendation:'Separate profile data access from identity concerns before service extraction.' },
    { id:'order', name:'Order Management', category:'Core Domain', files:38, loc:24800, complexity:78, dependencies:11, dependents:7, coverage:58, risk:'High', recommendation:'Separate order orchestration logic from shared utilities and introduce domain interfaces before extracting this module.' },
    { id:'payment', name:'Payment Manager', category:'Core Domain', files:27, loc:19700, complexity:81, dependencies:8, dependents:5, coverage:55, risk:'High', recommendation:'Create a payment boundary and isolate billing/data access behind clear contracts.' },
    { id:'inventory', name:'Inventory', category:'Core Domain', files:31, loc:22100, complexity:68, dependencies:7, dependents:6, coverage:67, risk:'Medium', recommendation:'Introduce a repository abstraction and remove pricing feedback loops.' },
    { id:'shipping', name:'Shipping', category:'Core Domain', files:18, loc:12800, complexity:61, dependencies:5, dependents:3, coverage:70, risk:'Medium', recommendation:'Encapsulate carrier integrations and publish shipment events.' },
    { id:'notification', name:'Notifications', category:'Supporting Domain', files:13, loc:7600, complexity:42, dependencies:2, dependents:6, coverage:81, risk:'Low', recommendation:'Strong first extraction candidate. Replace direct calls with events.' },
    { id:'reporting', name:'Reporting', category:'Supporting Domain', files:24, loc:16900, complexity:76, dependencies:9, dependents:2, coverage:49, risk:'High', recommendation:'Separate reporting queries from transactional workloads and introduce read models.' },
    { id:'support', name:'Customer Support', category:'Supporting Domain', files:15, loc:9100, complexity:51, dependencies:4, dependents:2, coverage:76, risk:'Low', recommendation:'Define ticketing boundaries and decouple customer data lookup.' },
    { id:'pricing', name:'Pricing Engine', category:'Core Domain', files:16, loc:11800, complexity:74, dependencies:6, dependents:4, coverage:62, risk:'High', recommendation:'Break the circular dependency with Inventory using a pricing interface.' },
    { id:'legacy', name:'Legacy Utilities', category:'Shared Dependency', files:29, loc:17100, complexity:88, dependencies:12, dependents:11, coverage:28, risk:'Critical', recommendation:'Remove shared dependencies by moving utilities into owned modules or explicit platform libraries.' },
    { id:'db', name:'Shared Database', category:'Shared Dependency', files:0, loc:0, complexity:67, dependencies:0, dependents:8, coverage:0, risk:'Critical', recommendation:'Introduce data ownership boundaries before independent service deployment.' }
  ],
  architectureEdges: [
    ['auth','user'], ['user','order'], ['order','payment'], ['order','inventory'], ['order','shipping'], ['order','notification'],
    ['payment','db'], ['inventory','db'], ['shipping','db'], ['reporting','order'], ['reporting','payment'], ['pricing','inventory'],
    ['inventory','pricing'], ['legacy','order'], ['legacy','payment'], ['legacy','inventory']
  ],
  codeHealthMetrics: {
    maintainability:64, modularity:68, testing:61, dependencyHealth:57, documentation:71, codeQuality:74,
    complexity:78, duplication:17, deprecatedApis:29, criticalHotspots:7
  },
  debtSeverity: { high:18, medium:42, low:40 },
  debtCategories: [
    ['Tight Coupling',28], ['Duplicate Business Logic',22], ['Deprecated APIs',18],
    ['Large Classes',16], ['Shared Database Access',10], ['Other',6]
  ],
  hotspots: [
    {module:'OrderService', complexity:92, coupling:'High', coverage:41, risk:'Critical', recommendation:'Split orchestration logic'},
    {module:'LegacyUtils', complexity:88, coupling:'Critical', coverage:28, risk:'Critical', recommendation:'Remove shared dependencies'},
    {module:'PaymentManager', complexity:81, coupling:'High', coverage:55, risk:'High', recommendation:'Create payment boundary'},
    {module:'ReportEngine', complexity:76, coupling:'Medium', coverage:49, risk:'High', recommendation:'Separate reporting queries'},
    {module:'InventoryCore', complexity:68, coupling:'Medium', coverage:67, risk:'Medium', recommendation:'Introduce repository abstraction'},
    {module:'NotificationManager', complexity:52, coupling:'Low', coverage:81, risk:'Low', recommendation:'Good extraction candidate'}
  ],
  circularDependency: {
    id:'#03', path:['OrderService','InventoryManager','PricingEngine','OrderService'], severity:'Critical',
    impact:['Makes isolated testing difficult','Increases deployment risk','Creates hidden side effects','Prevents independent extraction'],
    recommendation:"Introduce an InventoryPricing interface and remove PricingEngine's direct dependency on OrderService."
  },
  microservices: [
    {id:'identity', name:'Identity Service', contains:['Authentication','User Management'], readiness:91, risk:'Low'},
    {id:'ordersvc', name:'Order Service', contains:['Order Management','Order Validation'], readiness:84, risk:'Medium'},
    {id:'paymentsvc', name:'Payment Service', contains:['Payment Manager','Billing'], readiness:88, risk:'Medium'},
    {id:'inventorysvc', name:'Inventory Service', contains:['Inventory','Stock Manager'], readiness:82, risk:'Medium'},
    {id:'shippingsvc', name:'Shipping Service', contains:['Shipping','Delivery Tracking'], readiness:79, risk:'Medium'},
    {id:'notificationsvc', name:'Notification Service', contains:['Email','SMS','Push Notifications'], readiness:95, risk:'Low', badge:'Best First Candidate'},
    {id:'reportingsvc', name:'Reporting Service', contains:['Reports','Analytics'], readiness:76, risk:'Medium'},
    {id:'supportsvc', name:'Support Service', contains:['Customer Support','Ticketing'], readiness:86, risk:'Low'}
  ],
  modernArchitecture: {
    nodes: [
      {id:'gateway', label:'API Gateway', type:'gateway'}, {id:'identity',label:'Identity Service',type:'service'}, {id:'orderS',label:'Order Service',type:'service'},
      {id:'supportS',label:'Support Service',type:'service'}, {id:'paymentS',label:'Payment Service',type:'service'}, {id:'inventoryS',label:'Inventory Service',type:'service'},
      {id:'shippingS',label:'Shipping Service',type:'service'}, {id:'event',label:'Event Bus',type:'event'}, {id:'notificationS',label:'Notification Service',type:'service'},
      {id:'reportingS',label:'Reporting Service',type:'service'}
    ],
    edges: [['gateway','identity'],['gateway','orderS'],['gateway','supportS'],['orderS','paymentS'],['orderS','inventoryS'],['orderS','shippingS'],['paymentS','event'],['event','notificationS'],['event','reportingS']]
  },
  migrationPhases: [
    {phase:1,title:'Stabilize the Monolith',status:'Recommended First',duration:'2–4 Weeks',risk:'Low',readiness:null,tasks:['Add module boundaries','Improve test coverage','Remove critical circular dependencies','Introduce interfaces']},
    {phase:2,title:'Extract Notification Service',status:'Ready',duration:'1–2 Weeks',risk:'Low',readiness:95,tasks:['Separate notification module','Add event-based communication','Remove direct order dependency','Create notification data store']},
    {phase:3,title:'Extract Identity Service',status:'Planned',duration:'2–3 Weeks',risk:'Low',readiness:91,tasks:['Separate authentication and user profiles','Define identity contracts','Move identity data ownership']},
    {phase:4,title:'Extract Payment Service',status:'Planned',duration:'3–4 Weeks',risk:'Medium',readiness:88,tasks:['Create payment facade','Separate billing data','Add idempotent payment events']},
    {phase:5,title:'Extract Orders and Inventory',status:'Planned',duration:'5–7 Weeks',risk:'High',readiness:83,tasks:['Break pricing loop','Define order/inventory APIs','Move transaction ownership carefully']},
    {phase:6,title:'Separate Reporting',status:'Planned',duration:'2–3 Weeks',risk:'Medium',readiness:76,tasks:['Create read model','Move analytics queries','Remove transactional DB reads']}
  ],
  migrationChecklist: [
    'Architecture analysis','Dependency mapping','Service boundary proposal','Stabilize interfaces',
    'Extract notification service','Extract identity service','Separate databases','Complete migration'
  ],
  notifications: [
    {text:'Critical circular dependency detected',time:'2 min ago',type:'danger'},
    {text:'OrderService complexity increased',time:'18 min ago',type:'warning'},
    {text:'Modernization strategy generated',time:'1 hour ago',type:'success'},
    {text:'Architecture scan completed',time:'2 hours ago',type:'info'}
  ],
  searchItems: [
    {name:'OrderService',page:'health',target:'OrderService'}, {name:'PaymentManager',page:'health',target:'PaymentManager'},
    {name:'LegacyUtils',page:'health',target:'LegacyUtils'}, {name:'InventoryCore',page:'health',target:'InventoryCore'},
    {name:'NotificationManager',page:'health',target:'NotificationManager'}, {name:'Identity Service',page:'modernization',target:'Identity Service'},
    {name:'Payment Service',page:'modernization',target:'Payment Service'}, {name:'Inventory Service',page:'modernization',target:'Inventory Service'}
  ]
};
