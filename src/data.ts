export type Role = 'admin'|'founder'|'manager'|'hr-marketing'|'staff'|'client';
export type EventItem = {id:string;client:string;type:string;date:string;time:string;venue:string;status:string;package:string;value:number;paid:number;crew:string[];gear:string[]};
export const initialEvents:EventItem[]=[
{id:'MVM-026',client:'Arjun Kumar',type:'Wedding',date:'2026-12-28',time:'06:00',venue:'Sri Vinayaga Mahal, Salem',status:'Confirmed',package:'Gold Wedding',value:285000,paid:100000,crew:['Vignesh M','Gokul N'],gear:['Sony A7 IV','24-70mm f/2.8']},
{id:'MVM-025',client:'Priya Ramesh',type:'Engagement',date:'2026-12-29',time:'17:00',venue:'The Palm, Salem',status:'Shoot scheduled',package:'Silver Event',value:95000,paid:45000,crew:['Karthik S'],gear:['Canon R6 II']},
{id:'MVM-024',client:'Meena Sundar',type:'Reception',date:'2027-01-03',time:'18:00',venue:'Grand Estancia, Salem',status:'Quote sent',package:'Premium',value:145000,paid:0,crew:[],gear:[]},
{id:'MVM-023',client:'Suresh Babu',type:'Pre-wedding',date:'2027-01-05',time:'06:30',venue:'Yercaud Lake, Salem',status:'Confirmed',package:'Cinematic',value:75000,paid:25000,crew:['Ajay P'],gear:['DJI RS 3','Sony A7 IV']},
{id:'MVM-021',client:'Arjun Kumar',type:'Engagement',date:'2026-12-05',time:'17:00',venue:'Hotel Grand Estancia, Salem',status:'Selection open',package:'Silver Event',value:60000,paid:60000,crew:['Karthik S'],gear:['Canon R6 II']},
{id:'MVM-022',client:'Divya Lakshmi',type:'Wedding',date:'2027-01-10',time:'05:30',venue:'Anandha Inn, Salem',status:'Editing',package:'Gold Wedding',value:225000,paid:175000,crew:['Vignesh M','Harini V'],gear:['Canon R6 II','70-200mm f/2.8']}
];
export const staffList=[
{name:'Vignesh M',kind:'Studio Staff',role:'Photographer',status:'Available'},
{name:'Harini V',kind:'Studio Staff',role:'Album Designer',status:'On project'},
{name:'Gokul N',kind:'Studio Staff',role:'Videographer',status:'Available'},
{name:'Ajay P',kind:'Temporary Staff',role:'Drone Operator',status:'Available'},
{name:'Karthik S',kind:'Temporary Staff',role:'Candid Photographer',status:'Assigned'}
];
export const inventory=[
{name:'Sony A7 IV',code:'CAM-001',category:'Camera',qty:2,available:1},
{name:'Canon R6 II',code:'CAM-002',category:'Camera',qty:2,available:1},
{name:'24-70mm f/2.8',code:'LEN-001',category:'Lens',qty:2,available:1},
{name:'70-200mm f/2.8',code:'LEN-002',category:'Lens',qty:1,available:0},
{name:'DJI RS 3',code:'ACC-001',category:'Stabilizer',qty:1,available:1}
];
export const navByRole:Record<string,string[]>={
admin:['Dashboard','Bookings & Events','Clients','Quotations','Calendar','Crew & Staff','Inventory','Finance','Photo Workflow','Editing & Albums','Marketing & Leads','Reports','Approvals','Automation','Audit Log','Settings'],
founder:['Overview','Bookings & Events','Clients','Finance Overview','Revenue & Payments','Expenses','Profit by Event','Inventory & Gear','Team & HR','Marketing Overview','Approvals','Reports','Notifications'],
manager:['Dashboard','Bookings & Events','New Booking','Quotations','Calendar','Crew Assignment','Shoot Progress','Photo Selection','Editing & Albums','Delivery','Tasks','Event Expenses'],
'hr-marketing':['HR Dashboard','Staff Directory','Attendance & Leave','Payroll & Payments','Recruitment','Leads & Enquiries','Follow-ups','Campaigns','Referrals & Coupons','Consent & Reviews'],
staff:['My Dashboard','My Schedule','Event Details','My Tasks','Attendance & Leave','Shoot Uploads','Editing Queue','Album Tasks','Notifications'],
client:['My Dashboard','My Bookings','Package & Quote','Payments','Photo Selection','Gallery & Album','Downloads','Coupons','Support']
};
