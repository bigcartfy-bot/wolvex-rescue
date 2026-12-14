self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("push",e=>{
  let d={};
  try{d=e.data.json()}catch(_){d={title:"Wolvex Rescue",body:e.data?e.data.text():""}}
  e.waitUntil(self.registration.showNotification(d.title||"Wolvex Rescue alert",{
    body:d.body||"",icon:"/icon-192.png",badge:"/icon-192.png",
    vibrate:[300,150,300,150,600],requireInteraction:true,data:{url:d.url||"/"}
  }));
});
self.addEventListener("notificationclick",e=>{
  e.notification.close();
  e.waitUntil(clients.openWindow(e.notification.data&&e.notification.data.url||"/"));
});
