// Four private practice exercises; never touches money, mileage, or a live trip.
const parkCourses48=[
 {name:'Warehouse · left approach',offset:-2.45,clear:.83,angle:0},
 {name:'Warehouse · right approach',offset:2.45,clear:.83,angle:0},
 {name:'Narrow-bay challenge',offset:-3.2,clear:.39,angle:-.10},
 {name:'Offset approach · cones',offset:3.5,clear:.55,angle:.13}
];
function parkCourse48(i){return parkCourses48[Number.isInteger(i)&&i>=0&&i<parkCourses48.length?i:0]}
function parkObstacle48(y,x,z,w,d){
 if(![y.x,y.z,y.yaw,y.len,y.halfWidth,x,z,w,d].every(Number.isFinite)||w<=0||d<=0)return false;
 const C=Math.cos(y.yaw),S=Math.sin(y.yaw),dx=x-y.x,dz=z-y.z,a=y.halfWidth,b=y.len*.5;
 return Math.abs(dx)<=w+a*Math.abs(C)+b*Math.abs(S)&&Math.abs(dz)<=d+a*Math.abs(S)+b*Math.abs(C)&&
 Math.abs(dx*C-dz*S)<=a+w*Math.abs(C)+d*Math.abs(S)&&Math.abs(dx*S+dz*C)<=b+w*Math.abs(S)+d*Math.abs(C);
}
function parkCones48(y){
 const len=y.len+1.9,points=[];
 for(const side of [-1,1])for(let i=0;i<5;i++)points.push([side*(y.width+.54),17.6-i*len*.24,.235,.235]);
 if(y.offset===3)points.push([-3.9,5,.24,.24],[3.9,5,.24,.24]);
 return points;
}
function parkIsClear48(y){
 if(![y.x,y.z,y.yaw,y.len,y.halfWidth].every(Number.isFinite))return false;
 const C=Math.abs(Math.cos(y.yaw)),S=Math.abs(Math.sin(y.yaw)),bx=y.halfWidth*C+y.len*.5*S,bz=y.halfWidth*S+y.len*.5*C;
 if(y.z+bz>18.38||y.z-bz< -18.38||Math.abs(y.x)+bx>18.55)return false;
 if(parkObstacle48(y,-13.22,13,3.8,1.05)||parkObstacle48(y,13.22,13,3.8,1.05))return false;
 return !parkCones48(y).some(p=>parkObstacle48(y,...p));
}
function parkComplete48(y){
 const course=parkCourse48(y.offset),xTol=Math.min(.58,course.clear*.75),rotTol=y.offset>=2?.07:.096;
 return !!y.backed&&Math.abs(y.x)<xTol&&Math.abs(y.z-y.goal)<.76&&Math.abs(y.yaw)<rotTol&&Math.abs(y.v)<.084&&parkIsClear48(y);
}
function parkingMenu48(){
 if(state.trip||mode!=='menu')return busy32();
 grid(L('Parking academy','पार्किङ अभ्यास'),L('Choose four reverse-parking courses. Cone contacts add practice time, not career fines. Your best time is stored per course.','चार अभ्यास छान्नुहोस्। कोनमा ठोक्किँदा अभ्यास समय बढ्छ।'),
 [...parkCourses48.map((c,i)=>[c.name+(state.parkRecords48?.[i]!=null?' · '+(state.parkRecords48[i]/10).toFixed(1)+' s':''),'startYard32(1,'+i+')']),
 [L('Back','फर्कनुहोस्'),'expansionMenu48()']]);
}
