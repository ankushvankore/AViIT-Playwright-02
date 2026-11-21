/*
Every promise has 3 states
1. pending
2. resolve - promise is fulfill - handled using then()
3. reject - promise is rejected - handled using catch()
*/

let myPromise1 = new Promise((resolve, reject)=>{
    console.log("Promise started...");
    let status = true;

    if(status){
        resolve("Promise resolved");
    }
    else{
        reject("Promise rejected");
    }    
})

myPromise1.then((res)=>{
    console.log(res);    
}).catch((res)=>{
    console.log(res);    
})

console.log("--------------------- Only Resolved Promise -----------------");
let myPromise2 = new Promise((resolve, resject)=>{
    resolve("Second promise resolved...")
})

myPromise2.then((res)=>{
    console.log(res);    
})

console.log("----------------- Only Rejected Promise -----------------");
let myPromise3 = new Promise((resolve, reject)=>{
    reject("Third promise rejected...")
})

myPromise3.catch((err)=>{
    console.log(err);    
})

console.log("--------------------- Promise.all() ----------------");
let p1 = new Promise((resolve, reject)=>{
    resolve("Promise p1 resolved!!!")
})

let p2 = new Promise((resolve, reject)=>{
    resolve("Promise 2 resolved!!!")
})

let p3 = new Promise((resolve, reject)=>{
    reject("Promise p3 rejected!!!")
})

Promise.all([p1, p2, p3]).then((res)=>{
    console.log(res);    
}).catch((err)=>{
    console.log(err);    
})

console.log("----------------- Promise.race() -----------------");
let p4 = new Promise((resolve, reject)=>{
    setTimeout(()=>{
        resolve("Promise p4 resolved!!!")
    }, 2000);
})

let p5 = new Promise((resolve, reject)=>{
    setTimeout(()=>{
        resolve("Promise p5 resolved!!!")
    }, 3000);
})

let p6 = new Promise((resolve, reject)=>{
    setTimeout(()=>{
        reject("Promise p6 rejected!!!")
    }, 4000);
})

Promise.race([p4, p5, p6]).then((res)=>{
    console.log(res);    
}).catch((err)=>{
    console.log(err);    
})